// client/components/TableCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface TableCardProps {
  number: number;
  seats: number;
  status: 'available' | 'occupied';
  onPress?: () => void;
}

const TableCard: React.FC<TableCardProps> = ({ number, seats, status, onPress }) => {
  return (
    <TouchableOpacity style={[styles.card, status === 'occupied' && styles.occupied]} onPress={onPress}>
      <Text style={styles.tableNumber}>Table {number}</Text>
      <Text style={styles.details}>{seats} {seats > 1 ? 'Seats' : 'Seat'}</Text>
      <Text style={[styles.status, status === 'available' ? styles.availableText : styles.occupiedText]}>
        {status.toUpperCase()}
      </Text>
    </TouchableOpacity>
  );
};

export default TableCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  occupied: {
    backgroundColor: '#ffe5e5', // light red for occupied tables
  },
  tableNumber: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  details: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  availableText: {
    color: '#28a745', // green
  },
  occupiedText: {
    color: '#dc3545', // red
  },
});
