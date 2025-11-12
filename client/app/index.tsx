// client/app/billing.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, Button, Alert, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { fetchTables, fetchMenu, createBill } from '../api/api';

interface Table {
  _id: string;
  number: number;
  status: string;
  seats: number;
}

interface MenuItem {
  _id: string;
  number: number;
  name: string;
  price: number;
}

interface SelectedItem {
  itemNumber: number;
  quantity: number;
}

const BillingScreen: React.FC = () => {
  const [tables, setTables] = useState<Table[]>([]);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const t = await fetchTables();
        const m = await fetchMenu();
        setTables(t);
        setMenu(m);
      } catch (err) {
        console.error(err);
        Alert.alert('Error', 'Failed to load tables or menu');
      }
    };
    loadData();
  }, []);

  const toggleItem = (item: MenuItem) => {
    setSelectedItems((prev) => {
      const existing = prev.find((i) => i.itemNumber === item.number);
      if (existing) {
        // Remove item if already selected
        return prev.filter((i) => i.itemNumber !== item.number);
      }
      return [...prev, { itemNumber: item.number, quantity: 1 }];
    });
  };

  const handleCreateBill = async () => {
    if (!selectedTable) return Alert.alert('Error', 'Select a table first');
    if (selectedItems.length === 0) return Alert.alert('Error', 'Select at least one menu item');

    setLoading(true);
    try {
      // Convert itemNumber → menuItemId
      const itemsWithId = selectedItems.map((i) => {
        const menuItem = menu.find((m) => m.number === i.itemNumber);
        if (!menuItem) throw new Error(`Menu item ${i.itemNumber} not found`);
        return { menuItemId: menuItem._id, quantity: i.quantity };
      });

      const res = await createBill({ tableId: selectedTable, items: itemsWithId });
      Alert.alert('Success', res.message || 'Bill created');

      // Reset selections
      setSelectedTable(null);
      setSelectedItems([]);
    } catch (err: any) {
      console.error(err);
      Alert.alert('Error', err.message || 'Failed to create bill');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Billing</Text>

      <Text style={styles.subheading}>Select Table:</Text>
      <FlatList
        horizontal
        data={tables}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.tableButton,
              selectedTable === item._id && { backgroundColor: '#ff6347' },
            ]}
            onPress={() => setSelectedTable(item._id)}
          >
            <Text style={{ color: selectedTable === item._id ? '#fff' : '#000' }}>
              Table {item.number} ({item.status})
            </Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.subheading}>Select Items:</Text>
      <FlatList
        data={menu}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => {
          const selected = selectedItems.find((i) => i.itemNumber === item.number);
          return (
            <TouchableOpacity
              style={[styles.menuItem, selected && { backgroundColor: '#ff6347' }]}
              onPress={() => toggleItem(item)}
            >
              <Text style={{ color: selected ? '#fff' : '#000' }}>
                {item.name} - ${item.price}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      <Button title={loading ? 'Creating Bill...' : 'Create Bill'} onPress={handleCreateBill} disabled={loading} />
    </View>
  );
};

export default BillingScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f7f7f7' },
  heading: { fontSize: 24, fontWeight: '600', marginBottom: 16 },
  subheading: { fontSize: 18, fontWeight: '500', marginVertical: 8 },
  tableButton: {
    padding: 12,
    marginRight: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  menuItem: {
    padding: 12,
    marginVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
});
