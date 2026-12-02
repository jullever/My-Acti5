import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';

import ApiDisplay from './ApiDisplay';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ApiDisplay />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff8f0',
  },
});
