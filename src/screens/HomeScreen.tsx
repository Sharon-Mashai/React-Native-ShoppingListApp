import { useMemo, useState } from "react";
import { Alert, FlatList, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View,} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import AddItemModal from "../components/AddItemModal";
import DeleteItemModal from "../components/DeleteItemModal";
import EditItemModal from "../components/EditItemModal";
import { addItem, deleteItem, editItem, togglePurchased,} from "../redux/slices/shoppingSlice";
import type { AppDispatch, RootState } from "../redux/store";
import type { ShoppingItem } from "../types/shopping";
import SettingsScreen from "./SettingsScreen";

export default function HomeScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.shopping.items);

  const [search, setSearch] = useState("");
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ShoppingItem | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"home" | "settings">("home");

  const purchasedCount = items.filter((item) => item.purchased).length;
  const totalCount = items.length;

  const progress =
    totalCount === 0 ? 0 : Math.round((purchasedCount / totalCount) * 100);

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
    setOpenMenuId(null);
    Alert.alert("Item updated", `${name} has been updated.`);
  };

  const openEditModal = (item: ShoppingItem) => {
    setSelectedItem(item);
    setOpenMenuId(null);
    setIsEditModalVisible(true);
  };

  const closeEditModal = () => {
    setIsEditModalVisible(false);
    setSelectedItem(null);
  };

  const openDeleteModal = (item: ShoppingItem) => {
    setSelectedItem(item);
    setOpenMenuId(null);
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

      <View style={styles.menuContainer}>
        <Pressable
          style={styles.menuButton}
          onPress={() => setOpenMenuId(openMenuId === item.id ? null : item.id)}
          accessibilityRole="button"
          accessibilityLabel={`More options for ${item.name}`}
          accessibilityState={{ expanded: openMenuId === item.id }}
        >
          <Text style={styles.menuButtonText}>•••</Text>
        </Pressable>

        {openMenuId === item.id && (
          <View style={styles.menuDropdown}>
            <Pressable
              style={styles.menuOption}
              onPress={() => openEditModal(item)}
            >
              <Text style={styles.menuOptionText}>Edit</Text>
            </Pressable>

            <View style={styles.menuDivider} />

            <Pressable
              style={styles.menuOption}
              onPress={() => openDeleteModal(item)}
            >
              <Text style={styles.deleteOptionText}>Delete</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );

  const renderHome = () => (
    <>
      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Text style={styles.heading}>My Shopping List</Text>
              <Text style={styles.subtitle}>
                Keep track of everything you need.
              </Text>
            </View>

            <View style={styles.progressCard}>
              <View style={styles.progressTop}>
                <View>
                  <Text style={styles.progressLabel}>YOUR PROGRESS</Text>
                  <Text style={styles.progressNumber}>
                    {purchasedCount} of {totalCount} items purchased
                  </Text>
                </View>

                <Text style={styles.progressPercentage}>{progress}%</Text>
              </View>

              <View style={styles.progressTrack}>
                <View
                  style={[styles.progressFill, { width: `${progress}%` }]}
                />
              </View>
            </View>

            <TextInput
              style={styles.searchInput}
              placeholder="Search your shopping list"
              placeholderTextColor="#999999"
              value={search}
              onChangeText={setSearch}
              clearButtonMode="while-editing"
              accessibilityLabel="Search shopping items"
            />

            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Shopping items</Text>
                <Text style={styles.sectionSubtitle}>
                  Everything you need to get
                </Text>
              </View>

              <View style={styles.itemCountBadge}>
                <Text style={styles.itemCount}>{totalCount}</Text>
              </View>
            </View>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Text style={styles.emptyIconText}>+</Text>
            </View>

            <Text style={styles.emptyTitle}>
              {search.trim() ? "No items found" : "Your list is empty"}
            </Text>

            <Text style={styles.emptyMessage}>
              {search.trim()
                ? "Try searching with a different name."
                : "Start building your shopping list by adding your first item."}
            </Text>
          </View>
        }
      />

      <View style={styles.addButtonContainer}>
        <Pressable
          style={styles.addButton}
          onPress={() => setIsAddModalVisible(true)}
          accessibilityRole="button"
        >
          <Text style={styles.addButtonText}>+ Add Item</Text>
        </Pressable>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {activeTab === "home" ? renderHome() : <SettingsScreen />}
      </View>

      <View style={styles.bottomNavigation}>
        <Pressable
          style={styles.navItem}
          onPress={() => setActiveTab("home")}
          accessibilityRole="button"
          accessibilityLabel="Home"
          accessibilityState={{ selected: activeTab === "home" }}
        >
          <Text
            style={[
              styles.navIcon,
              activeTab === "home" && styles.activeNavText,
            ]}
          >
            ⌂
          </Text>
          <Text
            style={[
              styles.navLabel,
              activeTab === "home" && styles.activeNavText,
            ]}
          >
            Home
          </Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => {
            setOpenMenuId(null);
            setActiveTab("settings");
          }}
          accessibilityRole="button"
          accessibilityLabel="Settings"
          accessibilityState={{ selected: activeTab === "settings" }}
        >
          <Text
            style={[
              styles.navIcon,
              activeTab === "settings" && styles.activeNavText,
            ]}
          >
            ⚙
          </Text>
          <Text
            style={[
              styles.navLabel,
              activeTab === "settings" && styles.activeNavText,
            ]}
          >
            Settings
          </Text>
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
    width: "100%",
    maxWidth: 650,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingTop: 22,
  },
  header: {
    marginBottom: 26,
  },
  heading: {
    fontSize: 27,
    fontWeight: "700",
    color: "#111111",
    letterSpacing: -0.7,
  },
  subtitle: {
    fontSize: 13,
    color: "#777777",
    marginTop: 7,
  },
  progressCard: {
    backgroundColor: "#F5F5F5",
    borderRadius: 14,
    padding: 18,
    marginBottom: 20,
  },
  progressTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  progressLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#777777",
    letterSpacing: 1.1,
    marginBottom: 7,
  },
  progressNumber: {
    fontSize: 13,
    color: "#111111",
    fontWeight: "500",
  },
  progressPercentage: {
    fontSize: 25,
    fontWeight: "700",
    color: "#111111",
  },
  progressTrack: {
    height: 6,
    borderRadius: 5,
    backgroundColor: "#E2E2E2",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 5,
    backgroundColor: "#111111",
  },
  searchInput: {
    height: 49,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 13,
    color: "#111111",
    marginBottom: 25,
    backgroundColor: "#FFFFFF",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111111",
  },
  sectionSubtitle: {
    fontSize: 12,
    color: "#999999",
    marginTop: 4,
  },
  itemCountBadge: {
    minWidth: 30,
    height: 30,
    paddingHorizontal: 8,
    borderRadius: 15,
    backgroundColor: "#F1F1F1",
    alignItems: "center",
    justifyContent: "center",
  },
  itemCount: {
    fontSize: 12,
    color: "#111111",
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: 12,
    flexGrow: 1,
  },
  itemCard: {
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom: 11,
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: "#AAAAAA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  checkboxChecked: {
    backgroundColor: "#111111",
    borderColor: "#111111",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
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
  menuContainer: {
    position: "relative",
    zIndex: 2,
  },
  menuButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
  },
  menuButtonText: {
    color: "#555555",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 1,
  },
  menuDropdown: {
    position: "absolute",
    top: 37,
    right: 0,
    width: 120,
    backgroundColor: "#FFFFFF",
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#EAEAEA",
    paddingVertical: 5,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 7,
    elevation: 5,
    zIndex: 10,
  },
  menuOption: {
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  menuOptionText: {
    fontSize: 13,
    color: "#111111",
    fontWeight: "500",
  },
  deleteOptionText: {
    fontSize: 13,
    color: "#777777",
    fontWeight: "500",
  },
  menuDivider: {
    height: 1,
    backgroundColor: "#EEEEEE",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingVertical: 45,
  },
  emptyIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#F3F3F3",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 17,
  },
  emptyIconText: {
    fontSize: 28,
    color: "#777777",
    fontWeight: "300",
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111111",
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 13,
    color: "#888888",
    textAlign: "center",
    lineHeight: 20,
  },
  addButtonContainer: {
    paddingTop: 10,
    paddingBottom: 12,
    backgroundColor: "#FFFFFF",
  },
  addButton: {
    height: 52,
    backgroundColor: "#111111",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  bottomNavigation: {
    height: 65,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingBottom: 5,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  navIcon: {
    fontSize: 20,
    color: "#999999",
  },
  navLabel: {
    fontSize: 11,
    color: "#999999",
    fontWeight: "500",
  },
  activeNavText: {
    color: "#111111",
    fontWeight: "700",
  },
});
