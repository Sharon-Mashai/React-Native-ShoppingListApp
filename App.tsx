
import { useEffect, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Provider, useDispatch, useSelector } from "react-redux";

import { setItems } from "./src/redux/slices/shoppingSlice";
import { store } from "./src/redux/store";
import HomeScreen from "./src/screens/HomeScreen";
import type { AppDispatch, RootState } from "./src/redux/store";
import {
  loadShoppingItems,
  saveShoppingItems,
} from "./src/utils/storage";

function AppContent() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.shopping.items);

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadItems = async () => {
      try {
        const savedItems = await loadShoppingItems();
        dispatch(setItems(savedItems));
      } catch (error) {
        console.error("Could not restore shopping list:", error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadItems();
  }, [dispatch]);

  useEffect(() => {
    if (!isLoaded) return;

    const saveItems = async () => {
      try {
        await saveShoppingItems(items);
      } catch (error) {
        console.error("Could not save shopping list:", error);
      }
    };

    saveItems();
  }, [items, isLoaded]);

  if (!isLoaded) {
    return null;
  }

  return (
    <View style={styles.screen}>
      <View style={styles.appFrame}>
        <StatusBar style="dark" />
        <HomeScreen />
      </View>
    </View>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    backgroundColor: Platform.OS === "web" ? "#F1F1F1" : "#FFFFFF",
  },
  appFrame: {
    flex: 1,
    width: "100%",
    maxWidth: Platform.OS === "web" ? 650 : undefined,
    backgroundColor: "#FFFFFF",
    ...(Platform.OS === "web"
      ? {
          shadowColor: "#000000",
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.12,
          shadowRadius: 12,
          elevation: 5,
        }
      : {}),
  },
});
