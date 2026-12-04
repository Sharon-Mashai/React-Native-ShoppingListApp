import { useEffect, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Check,
  ChevronRight,
  Database,
  Download,
  Pencil,
  X,
} from "lucide-react-native";

const USERNAME_KEY = "@shopping_list/username";

export default function SettingsScreen() {
  const [username, setUsername] = useState("Guest");
  const [editedUsername, setEditedUsername] = useState("Guest");
  const [isEditing, setIsEditing] = useState(false);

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
    }
  };

  const cancelEditing = () => {
    setEditedUsername(username);
    setIsEditing(false);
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
            <View style={styles.settingRow}>
              <Database size={22} color="#111111" />

              <Text style={styles.settingLabel}>Clear List</Text>

              <ChevronRight size={20} color="#777777" />
            </View>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <Download size={22} color="#111111" />

              <Text style={styles.settingLabel}>Export List</Text>

              <ChevronRight size={20} color="#777777" />
            </View>
          </View>
        </View>
      </View>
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
});
