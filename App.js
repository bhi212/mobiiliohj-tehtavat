import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {

  const PressHandler = () => {
    Alert.alert("Pressed!")
  }

  return (
    <View style={styles.container}>
      <Text>Hello, World!</Text>
      <Button onPress={PressHandler} title="Press me"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
