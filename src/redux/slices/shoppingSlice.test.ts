
import shoppingReducer, {
  setItems,
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
} from "./shoppingSlice";

import type { ShoppingItem } from "../../types/shopping";

describe("shoppingSlice", () => {
  const sampleItem: ShoppingItem = {
    id: "1",
    name: "Milk",
    quantity: 2,
    purchased: false,
  };

  it("should return the initial state", () => {
    const state = shoppingReducer(undefined, { type: "unknown" });

    expect(state).toEqual({
      items: [],
    });
  });

  it("should add a shopping item", () => {
    const state = shoppingReducer(undefined, addItem(sampleItem));

    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toEqual(sampleItem);
  });

  it("should edit an existing shopping item", () => {
    const state = {
      items: [sampleItem],
    };

    const updatedState = shoppingReducer(
      state,
      editItem({
        id: "1",
        name: "Bread",
        quantity: 3,
      }),
    );

    expect(updatedState.items[0]).toEqual({
      id: "1",
      name: "Bread",
      quantity: 3,
      purchased: false,
    });
  });

  it("should delete a shopping item", () => {
    const state = {
      items: [sampleItem],
    };

    const updatedState = shoppingReducer(state, deleteItem("1"));

    expect(updatedState.items).toHaveLength(0);
  });

  it("should mark an item as purchased", () => {
    const state = {
      items: [sampleItem],
    };

    const updatedState = shoppingReducer(state, togglePurchased("1"));

    expect(updatedState.items[0].purchased).toBe(true);
  });

  it("should mark a purchased item as not purchased", () => {
    const purchasedItem: ShoppingItem = {
      ...sampleItem,
      purchased: true,
    };

    const state = {
      items: [purchasedItem],
    };

    const updatedState = shoppingReducer(state, togglePurchased("1"));

    expect(updatedState.items[0].purchased).toBe(false);
  });

  it("should restore saved shopping items", () => {
    const savedItems: ShoppingItem[] = [
      sampleItem,
      {
        id: "2",
        name: "Eggs",
        quantity: 12,
        purchased: true,
      },
    ];

    const state = shoppingReducer(undefined, setItems(savedItems));

    expect(state.items).toEqual(savedItems);
    expect(state.items).toHaveLength(2);
  });
});
