import { useEffect, useState } from "react";
import { SafeAreaView, StyleSheet, Text, TextInput, View, Pressable,} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Check, ChevronRight, Database, Download, Pencil, Palette, X,} from "lucide-react-native";
import { useTheme } from "../context/ThemeContext";

const USERNAME_KEY = "@shopping_list/username";

export default function SettingsScreen() {
  const [username, setUsername] = useState("Guest");
  const [editedUsername, setEditedUsername] = useState("Guest");
  const [isEditing, setIsEditing] = useState(false);

  const { theme, colors, toggleTheme } = useTheme();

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
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.content}>
        <Text style={[styles.heading, { color: colors.text }]}>Settings</Text>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Profile
          </Text>

          <View
            style={[
              styles.settingsCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <View style={styles.settingRow}>
              <View style={styles.usernameContent}>
                <Text style={[styles.settingLabel, { color: colors.text }]}>
                  Username
                </Text>

                {isEditing ? (
                  <TextInput
                    style={[
                      styles.usernameInput,
                      {
                        color: colors.text,
                        borderBottomColor: colors.border,
                      },
                    ]}
                    value={editedUsername}
                    onChangeText={setEditedUsername}
                    placeholder="Enter username"
                    placeholderTextColor={colors.secondaryText}
                    autoFocus
                    maxLength={30}
                  />
                ) : (
                  <Text
                    style={[
                      styles.usernameValue,
                      { color: colors.secondaryText },
                    ]}
                  >
                    {username}
                  </Text>
                )}
              </View>

              {isEditing ? (
                <>
                  <Pressable
                    onPress={saveUsername}
                    style={styles.actionButton}
                    accessibilityLabel="Save username"
                  >
                    <Check size={20} color={colors.text} />
                  </Pressable>

                  <Pressable
                    onPress={cancelEditing}
                    style={styles.actionButton}
                    accessibilityLabel="Cancel editing"
                  >
                    <X size={20} color={colors.secondaryText} />
                  </Pressable>
                </>
              ) : (
                <Pressable
                  onPress={() => setIsEditing(true)}
                  style={styles.actionButton}
                  accessibilityLabel="Edit username"
                >
                  <Pencil size={19} color={colors.secondaryText} />
                </Pressable>
              )}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            App Preferences
          </Text>

          <View
            style={[
              styles.settingsCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Pressable
              style={styles.settingRow}
              onPress={toggleTheme}
              accessibilityRole="button"
              accessibilityLabel={`Change theme. Current theme: ${theme}`}
            >
              <Palette size={22} color={colors.text} />

              <Text style={[styles.settingLabel, { color: colors.text }]}>
                Theme
              </Text>

              <Text
                style={[styles.settingValue, { color: colors.secondaryText }]}
              >
                {theme === "light" ? "Light" : "Dark"}
              </Text>

              <ChevronRight size={20} color={colors.secondaryText} />
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Data
          </Text>

          <View
            style={[
              styles.settingsCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <View style={styles.settingRow}>
              <Database size={22} color={colors.text} />

              <Text style={[styles.settingLabel, { color: colors.text }]}>
                Clear List
              </Text>

              <ChevronRight size={20} color={colors.secondaryText} />
            </View>

            <View
              style={[styles.divider, { backgroundColor: colors.divider }]}
            />

            <View style={styles.settingRow}>
              <Download size={22} color={colors.text} />

              <Text style={[styles.settingLabel, { color: colors.text }]}>
                Export List
              </Text>

              <ChevronRight size={20} color={colors.secondaryText} />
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
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 10,
  },
  settingsCard: {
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
  },
  settingValue: {
    fontSize: 14,
  },
  usernameContent: {
    flex: 1,
  },
  usernameValue: {
    fontSize: 13,
    marginTop: 5,
  },
  usernameInput: {
    fontSize: 13,
    padding: 0,
    marginTop: 5,
    borderBottomWidth: 1,
  },
  actionButton: {
    padding: 6,
  },
  divider: {
    height: 1,
  },
});
