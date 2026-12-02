import { useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import AddItemModal from "../components/AddItemModal";
import DeleteItemModal from "../components/DeleteItemModal";
import EditItemModal from "../components/EditItemModal";
import {
  addItem,
  deleteItem,
  editItem,
  togglePurchased,
} from "../redux/slices/shoppingSlice";
import type { AppDispatch, RootState } from "../redux/store";
import type { ShoppingItem } from "../types/shopping";

export default function HomeScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.shopping.items);

  const [search, setSearch] = useState("");
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ShoppingItem | null>(null);

  const purchasedCount = items.filter((item) => item.purchased).length;
  const totalCount = items.length;

  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [items, search]);

  const handleAddItem = (name: string, quantity: number) => {
    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name,
      quantity,
      purchased: false,
    };

    dispatch(addItem(newItem));
    setIsAddModalVisible(false);
    Alert.alert("Item added", `${name} has been added to your list.`);
  };

  const handleEditItem = (id: string, name: string, quantity: number) => {
    dispatch(editItem({ id, name, quantity }));
    setIsEditModalVisible(false);
    setSelectedItem(null);
    Alert.alert("Item updated", `${name} has been updated.`);
  };

  const openEditModal = (item: ShoppingItem) => {
    setSelectedItem(item);
    setIsEditModalVisible(true);
  };

  const closeEditModal = () => {
    setIsEditModalVisible(false);
    setSelectedItem(null);
  };

  const openDeleteModal = (item: ShoppingItem) => {
    setSelectedItem(item);
    setIsDeleteModalVisible(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalVisible(false);
    setSelectedItem(null);
  };

  const handleDeleteItem = () => {
    if (!selectedItem) return;

    const itemName = selectedItem.name;

    dispatch(deleteItem(selectedItem.id));
    closeDeleteModal();

    Alert.alert("Item deleted", `${itemName} has been removed from your list.`);
  };

  const renderItem = ({ item }: { item: ShoppingItem }) => (
    <View style={styles.itemCard}>
      <Pressable
        style={[styles.checkbox, item.purchased && styles.checkboxChecked]}
        onPress={() => dispatch(togglePurchased(item.id))}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        accessibilityLabel={`Mark ${item.name} as ${
          item.purchased ? "not purchased" : "purchased"
        }`}
      >
        {item.purchased && <Text style={styles.checkmark}>✓</Text>}
      </Pressable>

      <View style={styles.itemDetails}>
        <Text style={[styles.itemName, item.purchased && styles.purchasedText]}>
          {item.name}
        </Text>
        <Text style={styles.itemQuantity}>Quantity: {item.quantity}</Text>
      </View>

      <Pressable
        style={styles.editButton}
        onPress={() => openEditModal(item)}
        accessibilityRole="button"
        accessibilityLabel={`Edit ${item.name}`}
      >
        <Text style={styles.editButtonText}>Edit</Text>
      </Pressable>

      <Pressable
        style={styles.editButton}
        onPress={() => openDeleteModal(item)}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${item.name}`}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.heading}>My Shopping List</Text>
        <Text style={styles.subtitle}>Keep track of everything you need.</Text>

        <View style={styles.progressCard}>
          <View>
            <Text style={styles.progressLabel}>YOUR PROGRESS</Text>
            <Text style={styles.progressNumber}>
              {purchasedCount} of {totalCount} items purchased
            </Text>
          </View>

          <Text style={styles.progressPercentage}>
            {totalCount === 0
              ? "0%"
              : `${Math.round((purchasedCount / totalCount) * 100)}%`}
          </Text>
        </View>

        <TextInput
          style={styles.searchInput}
          placeholder="Search your shopping list"
          placeholderTextColor="#999999"
          value={search}
          onChangeText={setSearch}
          clearButtonMode="while-editing"
        />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shopping items</Text>
          <Text style={styles.itemCount}>{totalCount} items</Text>
        </View>

        {filteredItems.length > 0 ? (
          <FlatList
            data={filteredItems}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>
              {search.trim() ? "No items found" : "Your list is empty"}
            </Text>
            <Text style={styles.emptyMessage}>
              {search.trim()
                ? "Try searching with a different name."
                : "Your shopping items will appear here once you add them."}
            </Text>
          </View>
        )}

        <Pressable
          style={styles.addButton}
          onPress={() => setIsAddModalVisible(true)}
        >
          <Text style={styles.addButtonText}>+ Add Item</Text>
        </Pressable>
      </View>

      <AddItemModal
        visible={isAddModalVisible}
        onClose={() => setIsAddModalVisible(false)}
        onSave={handleAddItem}
      />

      <EditItemModal
        visible={isEditModalVisible}
        item={selectedItem}
        onClose={closeEditModal}
        onSave={handleEditItem}
      />

      <DeleteItemModal
        visible={isDeleteModalVisible}
        item={selectedItem}
        onClose={closeDeleteModal}
        onConfirm={handleDeleteItem}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111111",
  },
  subtitle: {
    fontSize: 14,
    color: "#777777",
    marginTop: 8,
    marginBottom: 28,
  },
  progressCard: {
    backgroundColor: "#F5F5F5",
    borderRadius: 14,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  progressLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#777777",
    letterSpacing: 1,
    marginBottom: 8,
  },
  progressNumber: {
    fontSize: 14,
    color: "#111111",
    fontWeight: "500",
  },
  progressPercentage: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111111",
  },
  searchInput: {
    height: 50,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 14,
    color: "#111111",
    marginBottom: 26,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111111",
  },
  itemCount: {
    fontSize: 13,
    color: "#777777",
  },
  listContent: {
    paddingBottom: 24,
  },
  itemCard: {
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 23,
    height: 23,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: "#999999",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  checkboxChecked: {
    backgroundColor: "#111111",
    borderColor: "#111111",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111111",
  },
  itemQuantity: {
    fontSize: 12,
    color: "#777777",
    marginTop: 5,
  },
  purchasedText: {
    color: "#999999",
    textDecorationLine: "line-through",
  },
  editButton: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginLeft: 8,
  },
  editButtonText: {
    color: "#111111",
    fontSize: 13,
    fontWeight: "600",
  },
  deleteButtonText: {
    color: "#777777",
    fontSize: 13,
    fontWeight: "600",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingBottom: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111111",
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 14,
    color: "#777777",
    textAlign: "center",
    lineHeight: 21,
  },
  addButton: {
    height: 54,
    backgroundColor: "#111111",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    marginBottom: 16,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
});
