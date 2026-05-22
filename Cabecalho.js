import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Cabecalho(){
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SECTIONLIST</Text>
      <Text style={styles.subtitle}>Lista de Tarefas</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 18,
    alignItems: 'center',
    backgroundColor: '#111827',
    borderBottomWidth: 1,
    borderBottomColor: '#22c55e',
  },
  title: {
    color: '#f8fafc',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  subtitle: {
    color: '#34d399',
    marginTop: 8,
    fontSize: 16,
    fontWeight: '600',
  }
});
