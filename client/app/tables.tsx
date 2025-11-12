// client/app/tables.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import TableCard from '../components/TableCard';
import { fetchTables } from '../api/api';

interface Table {
  _id: string;
  number: number;
  seats: number;
  status: 'available' | 'occupied';
}

const TablesScreen: React.FC = () => {
  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getTables = async () => {
      try {
        const data = await fetchTables();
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
