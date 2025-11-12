// client/app/tables-billing.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList, TextInput, Alert, StyleSheet, ScrollView } from 'react-native';
import { fetchMenu, createBill } from '../api/api'; // make sure these functions exist

interface TableType {
  _id: string;
  number: number;
  status: 'empty' | 'occupied' | 'available';
}

interface MenuType {
  _id: string;
  name: string;
  number: number;
  price: number;
  description?: string;
}

interface SelectedItem {
  menuNumber: number;
  quantity: number;
}

const TablesBilling = () => {
  const [tables, setTables] = useState<TableType[]>([]);
  const [menu, setMenu] = useState<MenuType[]>([]);
  const [selectedTable, setSelectedTable] = useState<TableType | null>(null);
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // fetch menu items
    const loadMenu = async () => {
      try {
        const data = await fetchMenu();
        setMenu(data);
      } catch (err) {
        console.error('Failed to fetch menu', err);
      }
    };

    // fetch tables (or initialize mock tables)
    const initTables = () => {
      const mockTables: TableType[] = Array.from({ length: 10 }, (_, i) => ({
        _id: `${i + 1}`,
        number: i + 1,
        status: 'empty',
      }));
      setTables(mockTables);
    };

    loadMenu();
    initTables();
  }, []);

  const handleTablePress = (table: TableType) => {
    if (table.status === 'empty') {
      // mark as occupied
      setTables((prev) =>
        prev.map((t) =>
          t._id === table._id ? { ...t, status: 'occupied' } : t
        )
      );
      setSelectedTable({ ...table, status: 'occupied' });
    } else {
      // toggle selected table for billing
      setSelectedTable(table);
    }
    // reset selected items when switching tables
    setSelectedItems([]);
  };

  const handleQuantityChange = (menuNumber: number, quantity: number) => {
    setSelectedItems((prev) => {
      const exists = prev.find((i) => i.menuNumber === menuNumber);
      if (exists) {
        // update quantity
        return prev.map((i) =>
          i.menuNumber === menuNumber ? { ...i, quantity } : i
        );
      } else {
        // add new item
        return [...prev, { menuNumber, quantity }];
      }
    });
  };

  const handleCreateBill = async () => {
    if (!selectedTable) return Alert.alert('Error', 'Select a table first');
    if (selectedItems.length === 0)
      return Alert.alert('Error', 'Select at least one menu item');

    setLoading(true);
    try {
      // map menuNumber → menuItemId
      const itemsWithId = selectedItems.map((i) => {
        const menuItem = menu.find((m) => m.number === i.menuNumber);
        if (!menuItem) throw new Error(`Menu item ${i.menuNumber} not found`);
        return { menuItemId: menuItem._id, quantity: i.quantity };
      });

      const res = await createBill({ tableId: selectedTable._id, items: itemsWithId });
      Alert.alert('Success', res.message || 'Bill created');

      // mark table available
      setTables((prev) =>
        prev.map((t) =>
          t._id === selectedTable._id ? { ...t, status: 'available' } : t
        )
      );
      setSelectedTable(null);
      setSelectedItems([]);
    } catch (err: any) {
      console.error('Error creating bill:', err);
      Alert.alert('Error', err.message || 'Failed to create bill');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Tables</Text>
      <View style={styles.tablesContainer}>
        {tables.map((table) => (
          <Button
            key={table._id}
            title={`Table ${table.number} (${table.status})`}
            color={table.status === 'empty' ? '#28a745' : table.status === 'occupied' ? '#ff6347' : '#555'}
            onPress={() => handleTablePress(table)}
          />
        ))}
      </View>

      {selectedTable && selectedTable.status === 'occupied' && (
        <>
          <Text style={styles.heading}>Select Menu Items</Text>
          {menu.map((item) => {
            const selected = selectedItems.find((i) => i.menuNumber === item.number);
            return (
              <View key={item._id} style={styles.menuRow}>
                <Text style={styles.menuText}>{item.name} - ${item.price}</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="number-pad"
                  value={(selected?.quantity || 0).toString()}
                  onChangeText={(text) =>
                    handleQuantityChange(item.number, parseInt(text) || 0)
                  }
                />
              </View>
            );
          })}
          <Button
            title={loading ? 'Processing...' : 'Create Bill'}
            onPress={handleCreateBill}
            disabled={loading}
          />
        </>
      )}
    </ScrollView>
  );
};

export default TablesBilling;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f7f7f7' },
  heading: { fontSize: 22, fontWeight: '600', marginVertical: 12 },
  tablesContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  menuRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, justifyContent: 'space-between' },
  menuText: { flex: 1 },
  input: { width: 50, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 4, marginLeft: 8 },
});
