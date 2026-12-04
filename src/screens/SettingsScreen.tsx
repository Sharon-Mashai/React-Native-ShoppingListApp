import { useEffect, useState } from "react";
import {
  Alert,
  Modal,
  Platform,
  SafeAreaView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch, useSelector } from "react-redux";
import {
  Check,
  ChevronRight,
  Database,
  Download,
  Pencil,
  X,
} from "lucide-react-native";

import { clearItems } from "../redux/slices/shoppingSlice";
import type { AppDispatch, RootState } from "../redux/store";
import { clearShoppingItems } from "../utils/storage";

const USERNAME_KEY = "@shopping_list/username";

export default function SettingsScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.shopping.items);

  const [username, setUsername] = useState("Guest");
  const [editedUsername, setEditedUsername] = useState("Guest");
  const [isEditing, setIsEditing] = useState(false);
  const [isClearModalVisible, setIsClearModalVisible] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  useEffect(() => {
    const loadUsername = async () => {
      try {
        const savedUsername = await AsyncStorage.getItem(USERNAME_KEY);

        if (savedUsername) {
          setUsername(savedUsername);
          setEditedUsername(savedUsername);
        }
      } catch (error) {
        console.error("Failed to load username:", error);
      }
    };

    loadUsername();
  }, []);

  const saveUsername = async () => {
    const trimmedUsername = editedUsername.trim();

    if (!trimmedUsername) {
      return;
    }

    try {
      await AsyncStorage.setItem(USERNAME_KEY, trimmedUsername);
      setUsername(trimmedUsername);
      setEditedUsername(trimmedUsername);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to save username:", error);
      Alert.alert("Error", "Could not save your username.");
    }
  };

  const cancelEditing = () => {
    setEditedUsername(username);
    setIsEditing(false);
  };

  const handleClearList = async () => {
    if (isClearing) return;

    setIsClearing(true);

    try {
      await clearShoppingItems();
      dispatch(clearItems());
      setIsClearModalVisible(false);
    } catch (error) {
      console.error("Failed to clear shopping list:", error);
      Alert.alert("Error", "Could not clear your shopping list.");
    } finally {
      setIsClearing(false);
    }
  };

  const handleExportList = async () => {
    try {
      const exportContent =
        items.length === 0
          ? "Your shopping list is empty."
          : [
              "SHOPPING LIST",
              "==============",
              "",
              ...items.map(
                (item) =>
                  `${item.purchased ? "[Purchased]" : "[ ]"} ${item.name} - Quantity: ${item.quantity}`,
              ),
              "",
              `Total items: ${items.length}`,
              `Purchased: ${items.filter((item) => item.purchased).length}`,
              `Remaining: ${items.filter((item) => !item.purchased).length}`,
            ].join("\n");

      if (Platform.OS === "web") {
        const file = new Blob([exportContent], {
          type: "text/plain;charset=utf-8",
        });

        const fileUrl = URL.createObjectURL(file);
        const link = document.createElement("a");

        link.href = fileUrl;
        link.download = `shopping-list-${new Date().toISOString().slice(0, 10)}.txt`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(fileUrl);
      } else {
        await Share.share({
          title: "Shopping List",
          message: exportContent,
        });
      }
    } catch (error) {
      console.error("Failed to export shopping list:", error);
      Alert.alert("Export Failed", "Could not export your shopping list.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.heading}>Settings</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile</Text>

          <View style={styles.settingsCard}>
            <View style={styles.settingRow}>
              <View style={styles.usernameContent}>
                <Text style={styles.settingLabel}>Username</Text>

                {isEditing ? (
                  <TextInput
                    style={styles.usernameInput}
                    value={editedUsername}
                    onChangeText={setEditedUsername}
                    placeholder="Enter username"
                    placeholderTextColor="#888888"
                    autoFocus
                    maxLength={30}
                  />
                ) : (
                  <Text style={styles.usernameValue}>{username}</Text>
                )}
              </View>

              {isEditing ? (
                <>
                  <Pressable
                    onPress={saveUsername}
                    style={styles.actionButton}
                    accessibilityLabel="Save username"
                  >
                    <Check size={20} color="#111111" />
                  </Pressable>

                  <Pressable
                    onPress={cancelEditing}
                    style={styles.actionButton}
                    accessibilityLabel="Cancel editing"
                  >
                    <X size={20} color="#777777" />
                  </Pressable>
                </>
              ) : (
                <Pressable
                  onPress={() => setIsEditing(true)}
                  style={styles.actionButton}
                  accessibilityLabel="Edit username"
                >
                  <Pencil size={19} color="#777777" />
                </Pressable>
              )}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data</Text>

          <View style={styles.settingsCard}>
            <Pressable
              style={styles.settingRow}
              onPress={() => setIsClearModalVisible(true)}
              accessibilityRole="button"
              accessibilityLabel="Clear shopping list"
            >
              <Database size={22} color="#111111" />

              <Text style={styles.settingLabel}>Clear List</Text>

              <ChevronRight size={20} color="#777777" />
            </Pressable>

            <View style={styles.divider} />

            <Pressable
              style={styles.settingRow}
              onPress={handleExportList}
              accessibilityRole="button"
              accessibilityLabel="Export shopping list"
            >
              <Download size={22} color="#111111" />

              <Text style={styles.settingLabel}>Export List</Text>

              <ChevronRight size={20} color="#777777" />
            </Pressable>
          </View>
        </View>
      </View>

      <Modal
        visible={isClearModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsClearModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.confirmationModal}>
            <Text style={styles.modalTitle}>Clear Shopping List?</Text>

            <Text style={styles.modalMessage}>
              Are you sure you want to remove all {items.length} items from your
              shopping list? This action cannot be undone.
            </Text>

            <View style={styles.modalActions}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setIsClearModalVisible(false)}
                disabled={isClearing}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={styles.clearButton}
                onPress={handleClearList}
                disabled={isClearing}
              >
                <Text style={styles.clearButtonText}>
                  {isClearing ? "Clearing..." : "Clear List"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
  heading: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 32,
    color: "#111111",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 10,
    color: "#111111",
  },
  settingsCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E5E5",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
  },
  settingRow: {
    minHeight: 55,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  settingLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#111111",
  },
  usernameContent: {
    flex: 1,
  },
  usernameValue: {
    fontSize: 13,
    marginTop: 5,
    color: "#777777",
  },
  usernameInput: {
    fontSize: 13,
    padding: 0,
    marginTop: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",
    color: "#111111",
  },
  actionButton: {
    padding: 6,
  },
  divider: {
    height: 1,
    backgroundColor: "#EEEEEE",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  confirmationModal: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111111",
    marginBottom: 12,
  },
  modalMessage: {
    fontSize: 14,
    lineHeight: 21,
    color: "#777777",
    marginBottom: 24,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  cancelButton: {
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 8,
    backgroundColor: "#F2F2F2",
  },
  cancelButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333333",
  },
  clearButton: {
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 8,
    backgroundColor: "#D93636",
  },
  clearButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
