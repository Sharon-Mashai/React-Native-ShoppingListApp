import { Pressable, StyleSheet, Text, View } from "react-native";

type BottomNavigationProps = {
  activeTab: "home" | "settings";
  onHomePress: () => void;
  onAddPress: () => void;
  onSettingsPress: () => void;
};

export default function BottomNavigation({
  activeTab,
  onHomePress,
  onAddPress,
  onSettingsPress,
}: BottomNavigationProps) {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.navItem}
        onPress={onHomePress}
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
        style={styles.addNavItem}
        onPress={onAddPress}
        accessibilityRole="button"
        accessibilityLabel="Add shopping item"
      >
        <View style={styles.addButton}>
          <Text style={styles.addIcon}>+</Text>
        </View>
        <Text style={styles.navLabel}>Add</Text>
      </Pressable>

      <Pressable
        style={styles.navItem}
        onPress={onSettingsPress}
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
  );
}

const styles = StyleSheet.create({
  container: {
    height: 70,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    paddingBottom: 5,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  addNavItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#111111",
    alignItems: "center",
    justifyContent: "center",
  },
  addIcon: {
    fontSize: 27,
    lineHeight: 30,
    color: "#FFFFFF",
    fontWeight: "400",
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
