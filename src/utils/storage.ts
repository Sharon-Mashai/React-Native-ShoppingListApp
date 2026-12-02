
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ShoppingItem } from "../types/shopping";

const STORAGE_KEY = "@shopping_list/items";

export const loadShoppingItems = async (): Promise<ShoppingItem[]> => {
  try {
    const savedItems = await AsyncStorage.getItem(STORAGE_KEY);

    if (savedItems === null) {
      return [];
    }

    return JSON.parse(savedItems) as ShoppingItem[];
  } catch (error) {
    console.error("Failed to load shopping items:", error);
    throw error;
  }
};

export const saveShoppingItems = async (
  items: ShoppingItem[],
): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Failed to save shopping items:", error);
    throw error;
  }
};

export const clearShoppingItems = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear shopping items:", error);
    throw error;
  }
};
