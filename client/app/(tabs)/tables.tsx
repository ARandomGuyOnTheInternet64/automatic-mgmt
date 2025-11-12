// client/app/tables.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, Alert } from 'react-native';
import TableCard from '../../components/TableCard';
import { fetchTables, updateTableStatus } from '../../api/api';

interface Table {
  _id: string;
  number: number;
  seats: number;
  status: 'available' | 'occupied';
}

const TablesScreen: React.FC = () => {
  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getTables = async () => {
      try {
        const data: Table[] = await fetchTables();
        setTables(data);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch tables');
      } finally {
        setLoading(false);
      }
    };

    getTables();
  }, []);

  const handleTablePress = async (id: string) => {
    const table = tables.find(t => t._id === id);
    if (!table) return;

    if (table.status === 'occupied') {
      Alert.alert('Table is already occupied');
      return;
    }

     setTables(prev =>
      prev.map(t =>
        t._id === id ? { ...t, status: 'occupied' } : t
      )
    );

    try {
      await updateTableStatus(id, 'occupied'); // call backend
    } catch (err) {
      console.error(err);
      Alert.alert('Failed to update table status');

      // Revert UI if backend fails
      setTables(prev =>
        prev.map(t =>
          t._id === id ? { ...t, status: 'available' } : t
        )
      );
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#ff6347" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  if (tables.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No tables available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tables}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TableCard
            number={item.number}
            seats={item.seats}
            status={item.status}
            onPress={() => handleTablePress(item._id)}
          />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

export default TablesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  list: {
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: 'red',
    fontSize: 16,
  },
});
