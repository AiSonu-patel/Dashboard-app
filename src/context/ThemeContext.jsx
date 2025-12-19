import { createContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {

  const [theme, setTheme] = useLocalStorage("theme", "light");
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`${theme === "dark" ? "dark" : ""} min-h-screen`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
