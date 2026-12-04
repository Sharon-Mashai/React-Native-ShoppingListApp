# React Native Shopping List App

A simple, minimal shopping list application built with React Native and Expo. The application allows users to manage shopping items, track purchased items, search their lists, and store their data locally.

## App Preview

![Shopping List App Preview](assets/AppPreview.png)

## Features

- **Add items:** Add shopping items with a name and quantity.
- **Edit items:** Update an item's name and quantity.
- **Delete items:** Remove individual items after confirmation.
- **Track purchases:** Mark items as purchased or not purchased.
- **Search:** Search for shopping items by name.
- **Progress tracking:** View the number of purchased items compared to the total number of items.
- **Local persistence:** Shopping list data is saved locally and restored when the application is reopened.
- **User profile:** Set and save a username.
- **Clear list:** Remove all shopping items after confirmation.
- **Export list:** Export shopping list information as a text file on web or share it using the native sharing interface on mobile.

## Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Cross-platform application development |
| Expo SDK 58 | Development and application tooling |
| TypeScript | Static typing |
| Redux Toolkit | Shopping list state management |
| React Redux | Connecting components to the Redux store |
| AsyncStorage | Local data persistence |
| Lucide React Native | Application icons |

## Requirements

Before running the application, install:

- Node.js and npm
- A compatible development environment for Expo
- Expo Go or an appropriate development build for mobile testing
- A web browser for web testing

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Sharon-Mashai/React-Native-ShoppingListApp.git
   ```

2. Navigate into the project directory:

   ```bash
   cd React-Native-ShoppingListApp
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

## Running the Application

Start the Expo development server:

```bash
npm run start
```

Run on Android:

```bash
npm run android
```

Run on iOS:

```bash
npm run ios
```

Run on the web:

```bash
npm run web
```

## Project Structure

```text
React-Native-ShoppingListApp/
│
├── assets/
│   ├── AppPreview.png
│   └── Empty-State-Img.png
│
├── src/
│   ├── components/
│   │   ├── AddItemModal.tsx
│   │   ├── BottomNavigation.tsx
│   │   ├── DeleteItemModal.tsx
│   │   ├── EditItemModal.tsx
│   │   └── FeedbackModal.tsx
│   │
│   ├── redux/
│   │   ├── slices/
│   │   │   └── shoppingSlice.ts
│   │   └── store.ts
│   │
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   └── SettingsScreen.tsx
│   │
│   ├── types/
│   │   └── shopping.ts
│   │
│   └── utils/
│       └── storage.ts
│
├── App.tsx
├── app.json
├── index.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
└── USER_GUIDE.md
```

## Application Architecture

### State Management

Redux Toolkit manages the shopping list through the shopping slice.

The slice contains the following actions:

- `setItems` – restores shopping items into Redux state.
- `addItem` – adds a new shopping item.
- `editItem` – updates an existing item's name and quantity.
- `deleteItem` – removes an item using its ID.
- `togglePurchased` – changes an item's purchased status.
- `clearItems` – removes all shopping items from Redux state.

The Redux store is configured in `src/redux/store.ts` and provided to the application through React Redux's `Provider`.

### Data Persistence

AsyncStorage is used to store shopping list information locally.

The storage utility is located in:

```text
src/utils/storage.ts
```

It provides three main functions:

- `loadShoppingItems()` – retrieves saved shopping items.
- `saveShoppingItems()` – saves the current shopping list.
- `clearShoppingItems()` – removes the saved shopping list.

The storage key for shopping items is:

```text
@shopping_list/items
```

When the application starts, saved items are loaded into Redux. Changes to the shopping list are subsequently saved to AsyncStorage.

The username is stored separately using:

```text
@shopping_list/username
```

### Shopping Item Data Structure

Shopping items use the following TypeScript type:

```typescript
export type ShoppingItem = {
  id: string;
  name: string;
  quantity: number;
  purchased: boolean;
};
```

Each item has a unique identifier, a name, a quantity, and a purchased status.

## Validation and Error Handling

The Add Item and Edit Item forms validate user input.

- Item names cannot be empty.
- Quantity must be a positive integer.
- Invalid input displays an error message.
- Delete operations require confirmation.
- Clearing the shopping list requires confirmation.
- Storage and export errors are handled with error messages or alerts.

Successful add, edit, and delete operations display confirmation feedback.

## Testing

The application has been tested during development, including its shopping list operations, Redux state updates, persistence, and Settings features.

To check TypeScript for errors, run:

```bash
npx tsc --noEmit
```

The project currently does not define a dedicated automated test script in `package.json`.

Recommended feature checks include:

1. Add an item with a valid name and quantity.
2. Attempt to add an item with an empty name.
3. Attempt to enter an invalid quantity.
4. Edit an existing item.
5. Delete an item and verify the confirmation.
6. Mark an item as purchased and reverse the action.
7. Search for an existing item.
8. Close and reopen the application to verify persistence.
9. Clear the shopping list.
10. Export the shopping list.

## Developer Notes

- Keep shopping list state management inside the Redux shopping slice.
- Use the storage utility for shopping list persistence.
- Keep reusable interface components inside `src/components/`.
- Use the existing `ShoppingItem` type when working with shopping item data.
- Run the TypeScript check after making changes.

## Repository

GitHub: [React Native Shopping List App](https://github.com/Sharon-Mashai/React-Native-ShoppingListApp)
