import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function formatToday(){
  const today = new Date();
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const year = today.getFullYear();
  return `${day}/${month}/${year}`;
}

export default function Rodape(){
  return (
    <View style={styles.container}>
      <View style={styles.brand}>
        <View style={styles.logoPlaceholder} />
        <View style={{marginLeft:10}}>
          <Text style={styles.name}>Reivisson Luiz Cordeiro</Text>
          <Text style={styles.dateLabel}>{formatToday()}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#111827',
    borderTopWidth: 1,
    borderTopColor: '#1f2937',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#10b981',
  },
  name: { fontWeight: '700', color: '#f8fafc' },
  dateLabel: { color: '#cbd5e1', marginTop: 2 },
});
