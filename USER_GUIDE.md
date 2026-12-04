# Shopping List App – User Guide

## 1. Introduction

The Shopping List App helps users organise their shopping by creating and managing a list of items.

You can add items, update their details, remove items, mark purchases as completed, and track your shopping progress.

Your shopping list is saved locally so that your information is available when you reopen the application.

## 2. Home Screen

The Home screen is the main area of the application.

It displays:

- Your shopping list.
- The total number of items.
- Your shopping progress.
- A search field.
- The shopping items and their quantities.

When the shopping list is empty, an illustration and message encourage you to add your first item.

## 3. Adding a Shopping Item

1. Open the Home screen.
2. Select the **Add** option in the bottom navigation.
3. Enter the name of the shopping item.
4. Enter the quantity.
5. Select **Add to List**.

The item will be added to your shopping list.

A confirmation message will appear when the item is successfully added.

### Input Requirements

- The item name is required.
- The quantity must be a positive whole number.
- The default quantity is 1.

If the information is invalid, an error message will explain what needs to be corrected.

## 4. Editing a Shopping Item

1. Find the item you want to update.
2. Select the three-dot menu next to the item.
3. Select **Edit**.
4. Update the item name or quantity.
5. Select **Save Changes**.

The shopping list will display the updated information.

A confirmation message will appear after a successful update.

## 5. Deleting a Shopping Item

1. Find the item you want to remove.
2. Select its three-dot menu.
3. Select **Delete**.
4. Review the confirmation message.
5. Select **Delete Item** to confirm.

The item will be removed from your shopping list.

Select **Cancel** if you do not want to delete it.

## 6. Marking Items as Purchased

Each shopping item has a checkbox.

- Select an unchecked box to mark an item as purchased.
- Select the checked box again to mark it as not purchased.

Purchased items are visually distinguished from items that have not yet been purchased.

## 7. Searching for Items

1. Open the Home screen.
2. Select the search field.
3. Enter the name, or part of the name, of the item you are looking for.

The shopping list will automatically display matching items.

If no matching items are found, a message will suggest trying another search.

## 8. Tracking Shopping Progress

The progress section displays:

- The number of items purchased.
- The total number of items in the shopping list.

The purchased count updates when you mark items as purchased or reverse their status.

## 9. Settings

Select **Settings** from the bottom navigation to access the application's settings.

### Clearing the Shopping List

1. Open Settings.
2. Select **Clear List**.
3. Review the confirmation message.
4. Select **Clear List** to confirm.

All shopping items will be removed from the application and local shopping list storage.

**Warning:** Clearing the list cannot be undone.

### Exporting the Shopping List

1. Open Settings.
2. Select **Export List**.

The application prepares a text version of your shopping list.

The exported information includes:

- Item names.
- Item quantities.
- Purchased status.
- Total number of items.
- Number of purchased items.
- Number of remaining items.

On web, the application downloads a `.txt` file.

On Android and iOS, the native sharing interface opens so you can share the shopping list using an available application.

If the list is empty, the export indicates that your shopping list is empty.

## 10. Data Storage

Shopping list information is stored locally on the device using AsyncStorage.

The application automatically restores saved shopping items when it starts.

Your username is also saved locally.

The application does not require users to create an account to manage their shopping lists.

## 11. Navigation

The bottom navigation provides three main options:

| Option | Purpose |
|---|---|
| Home | View and manage shopping items |
| Add | Open the Add Item form |
| Settings | Manage username and shopping list data |

## 12. Tips for Using the App

- Enter clear item names to make searching easier.
- Use quantities to keep track of how much you need.
- Mark items as purchased as you shop.
- Review your progress to see how many items remain.
- Export your list when you need a separate copy.
- Be careful when using Clear List because the operation cannot be undone.

## 13. Troubleshooting

**An item cannot be added**

Check that the item name is not empty and that the quantity is a positive whole number.

**An item cannot be updated**

Make sure the updated name and quantity meet the input requirements.

**The shopping list is empty after reopening the app**

Check that the application has access to its local storage and that the previous changes were saved successfully.

**The shopping list cannot be exported**

Try again. On mobile, check that a suitable sharing option is available. On web, check whether the browser allows file downloads.

---

**End of User Guide**