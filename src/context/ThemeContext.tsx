import { createContext, useContext, useEffect, useState, type ReactNode,} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Theme = "light" | "dark";

type ThemeColors = {
  background: string;
  card: string;
  text: string;
  secondaryText: string;
  border: string;
  divider: string;
  inputBackground: string;
  inputText: string;
  inputPlaceholder: string;
  cardText: string;
  cardSecondaryText: string;
  navigation: string;
  navigationInactive: string;
};

type ThemeContextType = {
  theme: Theme;
  colors: ThemeColors;
  toggleTheme: () => void;
};

const THEME_KEY = "@shopping_list/theme";

const lightColors: ThemeColors = {
  background: "#FFFFFF",
  card: "#FFFFFF",
  text: "#111111",
  secondaryText: "#777777",
  border: "#E5E5E5",
  divider: "#EEEEEE",
  inputBackground: "#F5F5F5",
  inputText: "#111111",
  inputPlaceholder: "#888888",
  cardText: "#111111",
  cardSecondaryText: "#777777",
  navigation: "#FFFFFF",
  navigationInactive: "#888888",
};

const darkColors: ThemeColors = {
  background: "#242629",
  card: "#FFFFFF",
  text: "#F5F5F5",
  secondaryText: "#B8BBC0",
  border: "#44474D",
  divider: "#41444A",
  inputBackground: "#303338",
  inputText: "#FFFFFF",
  inputPlaceholder: "#B8BBC0",
  cardText: "#17191C",
  cardSecondaryText: "#70757D",
  navigation: "#303338",
  navigationInactive: "#B8BBC0",
};

const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_KEY);

        if (savedTheme === "light" || savedTheme === "dark") {
          setTheme(savedTheme);
        }
      } catch (error) {
        console.error("Could not load theme:", error);
      }
    };

    loadTheme();
  }, []);

  const toggleTheme = async () => {
    const newTheme: Theme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);

    try {
      await AsyncStorage.setItem(THEME_KEY, newTheme);
    } catch (error) {
      console.error("Could not save theme:", error);
    }
  };

  const colors = theme === "light" ? lightColors : darkColors;

  return (
    <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
