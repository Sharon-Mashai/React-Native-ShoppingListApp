import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ShoppingItem } from "../../types/shopping";

type ShoppingState = {
  items: ShoppingItem[];
};

const initialState: ShoppingState = {
  items: [],
};

const shoppingSlice = createSlice({
  name: "shopping",
  initialState,
  reducers: {
    setItems: (state, action: PayloadAction<ShoppingItem[]>) => {
      state.items = action.payload;
    },

    addItem: (state, action: PayloadAction<ShoppingItem>) => {
      state.items.push(action.payload);
    },

    editItem: (
      state,
      action: PayloadAction<{
        id: string;
        name: string;
        quantity: number;
      }>,
    ) => {
      const item = state.items.find((item) => item.id === action.payload.id);

      if (item) {
        item.name = action.payload.name;
        item.quantity = action.payload.quantity;
      }
    },

    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    togglePurchased: (state, action: PayloadAction<string>) => {
      const item = state.items.find((item) => item.id === action.payload);

      if (item) {
        item.purchased = !item.purchased;
      }
    },

    clearItems: (state) => {
      state.items = [];
    },
  },
});

export const {
  setItems,
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
  clearItems,
} = shoppingSlice.actions;

export default shoppingSlice.reducer;
