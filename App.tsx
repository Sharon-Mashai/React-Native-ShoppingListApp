import { useEffect, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Provider, useDispatch, useSelector } from "react-redux";

import { setItems } from "./src/redux/slices/shoppingSlice";
import { store } from "./src/redux/store";
import HomeScreen from "./src/screens/HomeScreen";
import type { AppDispatch, RootState } from "./src/redux/store";
import { loadShoppingItems, saveShoppingItems } from "./src/utils/storage";
import { ThemeProvider, useTheme } from "./src/context/ThemeContext";

function AppContent() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.shopping.items);
  const { theme, colors } = useTheme();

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
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={[styles.appFrame, { backgroundColor: colors.background }]}>
        <StatusBar style={theme === "light" ? "dark" : "light"} />
        <HomeScreen />
      </View>
    </View>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
  },
  appFrame: {
    flex: 1,
    width: "100%",
    maxWidth: Platform.OS === "web" ? 650 : undefined,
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
