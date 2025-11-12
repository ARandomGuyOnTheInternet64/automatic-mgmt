// client/app/billing.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, Button, FlatList, Alert, StyleSheet, TextInput } from 'react-native';
import { fetchTables, fetchMenu, createBill } from '../../api/api';

interface MenuItem {
  _id: string;
  name: string;
  number: number;
  price: number;
}

interface Table {
  _id: string;
  number: number;
  seats: number;
  status: string;
}

const BillingScreen: React.FC = () => {
  const [tables, setTables] = useState<Table[]>([]);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [selectedItems, setSelectedItems] = useState<{ itemNumber: number; quantity: number }[]>([]);

  const [loading, setLoading] = useState(false);

  // Fetch tables and menu on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const tablesData = await fetchTables();
        const menuData = await fetchMenu();
        setTables(tablesData);
        setMenu(menuData);
      } catch (err) {
        console.error(err);
        Alert.alert('Error', 'Failed to load tables or menu');
      }
    };
    loadData();
  }, []);

  const handleAddItem = (itemNumber: number) => {
    setSelectedItems((prev) => {
      const existing = prev.find((i) => i.itemNumber === itemNumber);
      if (existing) {
        return prev.map((i) =>
          i.itemNumber === itemNumber ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prev, { itemNumber, quantity: 1 }];
      }
    });
  };

const handleCreateBill = async () => {
  if (!selectedTable) return Alert.alert('Error', 'Select a table first');
  if (selectedItems.length === 0) return Alert.alert('Error', 'Select at least one menu item');

  setLoading(true);
  try {
    // Map itemNumber → menuItemId
    const itemsWithId = selectedItems.map((i) => {
      const menuItem = menu.find((m) => m.number === i.itemNumber);
      if (!menuItem) throw new Error(`Menu item ${i.itemNumber} not found`);
      return { menuItemId: menuItem._id, quantity: i.quantity };
    });

    // Create the bill
    const res = await createBill({ tableId: selectedTable, items: itemsWithId });
    Alert.alert('Success', res.message || 'Bill created');

    // Clear selections
    setSelectedTable(null);
    setSelectedItems([]);

    // Refresh tables so the updated status is reflected
    const updatedTables = await fetchTables();
    setTables(updatedTables); // assuming you have tables state in this component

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

      <Text style={styles.label}>Select Table:</Text>
      {tables.map((table) => (
        <Button
          key={table._id}
          title={`Table ${table.number} (${table.status})`}
          color={selectedTable === table._id ? '#ff6347' : '#555'}
          onPress={() => setSelectedTable(table._id)}
        />
      ))}

      <Text style={styles.label}>Menu Items:</Text>
      <FlatList
        data={menu}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.menuItem}>
            <Text>{item.name} - ${item.price}</Text>
            <Button title="Add" onPress={() => handleAddItem(item.number)} />
          </View>
        )}
      />

      <Button title={loading ? 'Creating Bill...' : 'Create Bill'} onPress={handleCreateBill} disabled={loading} />
    </View>
  );
};

export default BillingScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f7f7f7' },
  heading: { fontSize: 24, fontWeight: '600', marginBottom: 16, textAlign: 'center' },
  label: { fontSize: 18, fontWeight: '500', marginVertical: 8 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 4 },
});
