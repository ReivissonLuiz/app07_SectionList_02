import React from 'react';
import { StyleSheet, View } from 'react-native';
import Cabecalho from './components/Cabecalho';
import Conteudo from './components/Conteudo';
import Rodape from './components/Rodape';

export default function App() {
  return (
    <View style={styles.container}>
      <Cabecalho />
      <Conteudo />
      <Rodape />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingTop: 40,
  },
});
