import { useMemo, useRef, useState } from "react";
import { FlatList, Image, Modal, Platform, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View,} from "react-native";
import { Check, MoreVertical } from "lucide-react-native";
import { useDispatch, useSelector } from "react-redux";
import AddItemModal from "../components/AddItemModal";
import BottomNavigation from "../components/BottomNavigation";
import DeleteItemModal from "../components/DeleteItemModal";
import EditItemModal from "../components/EditItemModal";
import FeedbackModal from "../components/FeedbackModal";
import { addItem, deleteItem, editItem, togglePurchased,} from "../redux/slices/shoppingSlice";
import type { AppDispatch, RootState } from "../redux/store";
import type { ShoppingItem } from "../types/shopping";
import SettingsScreen from "./SettingsScreen";

type MenuButtonRef = {
  measureInWindow: (
    callback: (x: number, y: number, width: number, height: number) => void,
  ) => void;
};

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

  const [isFeedbackVisible, setIsFeedbackVisible] = useState(false);
  const [feedbackTitle, setFeedbackTitle] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const [menuPosition, setMenuPosition] = useState({
    top: 0,
    left: 0,
  });

  const menuButtonRefs = useRef<Record<string, MenuButtonRef | null>>({});

  const showFeedback = (title: string, message: string) => {
    setFeedbackTitle(title);
    setFeedbackMessage(message);
    setIsFeedbackVisible(true);
  };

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

    showFeedback(
      "Item Added Successfully",
      `${name} was successfully added to your shopping list.`,
    );
  };

  const handleEditItem = (id: string, name: string, quantity: number) => {
    dispatch(editItem({ id, name, quantity }));
    setIsEditModalVisible(false);
    setSelectedItem(null);
    setOpenMenuId(null);

    showFeedback(
      "Item Updated Successfully",
      `${name} was successfully updated.`,
    );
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

    showFeedback(
      "Item Deleted Successfully",
      `${itemName} was successfully deleted from your shopping list.`,
    );
  };

  const toggleItemMenu = (item: ShoppingItem) => {
    if (openMenuId === item.id) {
      setOpenMenuId(null);
      return;
    }

    if (Platform.OS === "web") {
      const button = menuButtonRefs.current[item.id];

      button?.measureInWindow(
        (x: number, y: number, width: number, height: number) => {
          setMenuPosition({
            top: y + height,
            left: x + width - 120,
          });

          setOpenMenuId(item.id);
        },
      );

      return;
    }

    setOpenMenuId(item.id);
  };

  const handleHomePress = () => {
    setActiveTab("home");
    setOpenMenuId(null);
  };

  const handleAddPress = () => {
    setOpenMenuId(null);
    setIsAddModalVisible(true);
  };

  const handleSettingsPress = () => {
    setOpenMenuId(null);
    setActiveTab("settings");
  };

  const renderItem = ({ item }: { item: ShoppingItem }) => (
    <View
      style={[styles.itemCard, openMenuId === item.id && styles.itemCardActive]}
    >
      <Pressable
        style={[
          styles.checkbox,
          {
            borderColor: item.purchased ? "#111111" : "#777777",
            backgroundColor: item.purchased ? "#111111" : "transparent",
          },
        ]}
        onPress={() => dispatch(togglePurchased(item.id))}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        accessibilityLabel={`Mark ${item.name} as ${
          item.purchased ? "not purchased" : "purchased"
        }`}
      >
        {item.purchased && (
          <Check size={15} color="#FFFFFF" strokeWidth={2.5} />
        )}
      </Pressable>

      <View style={styles.itemDetails}>
        <Text
          style={[
            styles.itemName,
            {
              color: item.purchased ? "#777777" : "#111111",
              textDecorationLine: item.purchased ? "line-through" : "none",
            },
          ]}
        >
          {item.name}
        </Text>
        <Text style={styles.itemQuantity}>Quantity: {item.quantity}</Text>
      </View>

      <View style={styles.menuContainer}>
        <Pressable
          ref={(node) => {
            menuButtonRefs.current[item.id] = node as MenuButtonRef | null;
          }}
          style={styles.menuButton}
          onPress={() => toggleItemMenu(item)}
          accessibilityRole="button"
          accessibilityLabel={`More options for ${item.name}`}
          accessibilityState={{ expanded: openMenuId === item.id }}
        >
          <MoreVertical size={21} color="#777777" strokeWidth={1.8} />
        </Pressable>

        {Platform.OS !== "web" && openMenuId === item.id && (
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
                style={[
                  styles.progressFill,
                  {
                    width: `${progress}%`,
                  },
                ]}
              />
            </View>
          </View>

          <TextInput
            style={styles.searchInput}
            placeholder="Search your shopping list"
            placeholderTextColor="#777777"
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
          {search.trim() ? (
            <>
              <Text style={styles.emptyTitle}>No items found</Text>
              <Text style={styles.emptyMessage}>
                Try searching with a different name.
              </Text>
            </>
          ) : (
            <>
              <Image
                source={require("../../assets/Empty-State-Img.png")}
                style={styles.emptyStateImage}
                resizeMode="contain"
                accessibilityLabel="Empty shopping cart illustration"
              />

              <Text style={styles.emptyTitle}>Your list is empty</Text>

              <Text style={styles.emptyMessage}>
                Start building your shopping list by adding your first item.
              </Text>
            </>
          )}
        </View>
      }
    />
  );

  const webMenuItem = items.find((item) => item.id === openMenuId);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {activeTab === "home" ? renderHome() : <SettingsScreen />}
      </View>

      <BottomNavigation
        activeTab={activeTab}
        onHomePress={handleHomePress}
        onAddPress={handleAddPress}
        onSettingsPress={handleSettingsPress}
      />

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

      <FeedbackModal
        visible={isFeedbackVisible}
        title={feedbackTitle}
        message={feedbackMessage}
        onClose={() => setIsFeedbackVisible(false)}
      />

      {Platform.OS === "web" && (
        <Modal
          visible={openMenuId !== null && webMenuItem !== undefined}
          transparent
          animationType="none"
          onRequestClose={() => setOpenMenuId(null)}
        >
          <View style={styles.webMenuOverlay}>
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={() => setOpenMenuId(null)}
            />

            {webMenuItem && (
              <View
                style={[
                  styles.menuDropdown,
                  styles.webMenuDropdown,
                  {
                    top: menuPosition.top,
                    left: menuPosition.left,
                  },
                ]}
              >
                <Pressable
                  style={styles.menuOption}
                  onPress={() => openEditModal(webMenuItem)}
                >
                  <Text style={styles.menuOptionText}>Edit</Text>
                </Pressable>

                <View style={styles.menuDivider} />

                <Pressable
                  style={styles.menuOption}
                  onPress={() => openDeleteModal(webMenuItem)}
                >
                  <Text style={styles.deleteOptionText}>Delete</Text>
                </Pressable>
              </View>
            )}
          </View>
        </Modal>
      )}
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
    letterSpacing: -0.7,
    color: "#111111",
  },
  subtitle: {
    fontSize: 13,
    marginTop: 7,
    color: "#777777",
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
    letterSpacing: 1.1,
    marginBottom: 7,
    color: "#777777",
  },
  progressNumber: {
    fontSize: 13,
    fontWeight: "500",
    color: "#111111",
  },
  progressPercentage: {
    fontSize: 25,
    fontWeight: "700",
    color: "#111111",
  },
  progressTrack: {
    height: 6,
    borderRadius: 5,
    overflow: "hidden",
    backgroundColor: "#E5E5E5",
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
    marginBottom: 25,
    backgroundColor: "#FFFFFF",
    color: "#111111",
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
    marginTop: 4,
    color: "#777777",
  },
  itemCountBadge: {
    minWidth: 30,
    height: 30,
    paddingHorizontal: 8,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F5F5",
  },
  itemCount: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111111",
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
    zIndex: 0,
  },
  itemCardActive: {
    zIndex: 10,
    elevation: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "600",
  },
  itemQuantity: {
    fontSize: 12,
    marginTop: 5,
    color: "#777777",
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
  menuDropdown: {
    position: "absolute",
    top: 37,
    right: 0,
    width: 120,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    backgroundColor: "#FFFFFF",
    paddingVertical: 5,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 7,
    elevation: 5,
    zIndex: 10,
  },
  webMenuOverlay: {
    flex: 1,
    backgroundColor: "transparent",
  },
  webMenuDropdown: {
    top: 0,
    right: undefined,
    zIndex: 1000,
    elevation: 10,
  },
  menuOption: {
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  menuOptionText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#111111",
  },
  deleteOptionText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#777777",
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
    paddingVertical: 35,
  },
  emptyStateImage: {
    width: 190,
    height: 160,
    marginBottom: 17,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
    color: "#111111",
  },
  emptyMessage: {
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
    color: "#777777",
  },
});
