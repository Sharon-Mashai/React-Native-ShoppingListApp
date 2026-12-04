import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

export default function SettingsScreen() {
  const items = useSelector((state: RootState) => state.shopping.items);

  const purchasedCount = items.filter((item) => item.purchased).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.heading}>Settings</Text>
        <Text style={styles.subtitle}>Manage your shopping list app.</Text>

        <View style={styles.settingsCard}>
          <Text style={styles.settingsTitle}>About</Text>
          <Text style={styles.settingsDescription}>
            My Shopping List helps you organise your shopping items and keep
            track of what you have purchased.
          </Text>
        </View>

        <View style={styles.settingsCard}>
          <Text style={styles.settingsTitle}>Your shopping list</Text>
          <Text style={styles.settingsDescription}>
            {items.length} items in your list
          </Text>
          <Text style={styles.settingsDescription}>
            {purchasedCount} items purchased
          </Text>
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
    fontSize: 27,
    fontWeight: "700",
    color: "#111111",
    letterSpacing: -0.7,
  },
  subtitle: {
    fontSize: 13,
    color: "#777777",
    marginTop: 7,
    marginBottom: 26,
  },
  settingsCard: {
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    padding: 17,
    marginBottom: 13,
  },
  settingsTitle: {
    fontSize: 14,
    color: "#111111",
    fontWeight: "700",
    marginBottom: 8,
  },
  settingsDescription: {
    fontSize: 13,
    color: "#777777",
    lineHeight: 20,
    marginBottom: 3,
  },
});
