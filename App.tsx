import { StatusBar } from "expo-status-bar";
import { Provider } from "react-redux";

import { store } from "./src/redux/store";
import HomeScreen from "./src/screens/HomeScreen";

export default function App() {
  return (
    <Provider store={store}>
      <StatusBar style="dark" />
      <HomeScreen />
    </Provider>
  );
}
