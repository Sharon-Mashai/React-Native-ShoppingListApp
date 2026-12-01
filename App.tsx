import { StatusBar } from "expo-status-bar";
import { Provider } from "react-redux";
import { StyleSheet, Text, View } from "react-native";
import { store } from "./src/redux/store";

export default function App() {
  return (
    <Provider store={store}>
      <View style={styles.container}>
        <Text>My Shopping List</Text>
        <StatusBar style="dark" />
      </View>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
});
