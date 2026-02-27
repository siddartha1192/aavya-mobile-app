import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello world</Text>
      <Text style={styles.text}>Welcome to React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Makes the View take up the whole screen
    justifyContent: 'center', // Centers children vertically
    alignItems: 'center', // Centers children horizontally
    backgroundColor: '#f5f5f5', // Optional: adds a light gray background
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 5,
  },
});

export default App;