import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Theme, lightTheme, darkTheme } from "../theme/colors";
import { getPrefs } from "../store/storage";

type Ctx = {
  theme: Theme;
  isDark: boolean;
  setIsDark: (v: boolean) => void;
};

const ThemeContext = createContext<Ctx>({
  theme: lightTheme, isDark: false, setIsDark: () => { },
});

export const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const theme = isDark ? darkTheme : lightTheme;

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem("cp.prefs");
      const p = await getPrefs();
      const isDarkSelected = p?.theme === 'dark';
      setIsDark(isDarkSelected);
      const obj = saved ? JSON.parse(saved) : {};
      await AsyncStorage.setItem("cp.prefs", JSON.stringify({ ...obj, theme: isDarkSelected ? "dark" : "light" }));
    })();
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, isDark, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeCtx = () => useContext(ThemeContext);
