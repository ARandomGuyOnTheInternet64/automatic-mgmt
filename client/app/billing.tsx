// client/app/billing.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, TextInput, Alert } from 'react-native';
import { fetchMenu, createBill } from '../api/api';

interface MenuItem {
  _id: string;
  name: string;
  price: number;
}

interface BillingItem {
  menuItemId: string;
  quantity: number;
}

const BillingScreen: React.FC = () => {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [tableId, setTableId] = useState<string>(''); // You can fetch from table selection in future

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const data = await fetchMenu();
        setMenu(data);
        // Initialize quantities
        const initQuantities: Record<string, number> = {};
        data.forEach((item: MenuItem) => (initQuantities[item._id] = 0));
        setQuantities(initQuantities);
      } catch (err) {
        console.error(err);
        Alert.alert('Error', 'Failed to load menu');
      }
    };
    loadMenu();
  }, []);

  const handleQuantityChange = (id: string, value: string) => {
    const qty = parseInt(value) || 0;
    setQuantities((prev) => ({ ...prev, [id]: qty }));
  };

  const handleCreateBill = async () => {
    const items: BillingItem[] = Object.entries(quantities)
      .filter(([_, qty]) => qty > 0)
      .map(([menuItemId, quantity]) => ({ menuItemId, quantity }));

    if (!tableId) {
      Alert.alert('Error', 'Please enter a Table ID');
      return;
    }

    if (items.length === 0) {
      Alert.alert('Error', 'Please select at least one item');
      return;
    }

    try {
      const data = await createBill({ tableId, items });
      Alert.alert('Success', 'Bill created successfully');
      console.log('Bill created:', data);
      // Reset quantities
      const reset: Record<string, number> = {};
      menu.forEach((item) => (reset[item._id] = 0));
      setQuantities(reset);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to create bill');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create Bill</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Table ID"
        value={tableId}
        onChangeText={setTableId}
      />

      <FlatList
        data={menu}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
            </View>
            <TextInput
              style={styles.qtyInput}
              keyboardType="numeric"
              value={quantities[item._id]?.toString() || '0'}
              onChangeText={(value) => handleQuantityChange(item._id, value)}
            />
          </View>
        )}
        contentContainerStyle={styles.list}
      />

      <Button title="Create Bill" onPress={handleCreateBill} color="#ff6347" />
    </View>
  );
};

export default BillingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    padding: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  list: {
    marginBottom: 16,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '500',
  },
  itemPrice: {
    fontSize: 14,
    color: '#666',
  },
  qtyInput: {
    width: 50,
    height: 35,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    textAlign: 'center',
    backgroundColor: '#fff',
  },
});
