// import { useContext } from "react";
// import { ThemeContext } from "../context/ThemeContext";
import { Bars3Icon } from "@heroicons/react/24/outline";
import { useRecoilState } from "recoil";
import { themeAtom } from "../recoil/themeAtom";

export default function Header({ title = "Dashboard", onMenuClick }) {

  // const { toggleTheme } = useContext(ThemeContext);
  const [theme, setTheme] = useRecoilState(themeAtom);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
    document.documentElement.classList.toggle("dark");
  };
  
  return (
    <header className="relative flex items-center justify-between h-16 px-4 sm:px-6 bg-white dark:bg-gray-800 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100 shadow-md">
      <button className="md:hidden absolute left-4" onClick={onMenuClick}>
        <Bars3Icon className="w-6 h-6 text-gray-900 dark:text-gray-100"/>
      </button>
      <h1 className="flex-1 text-xl sm:text-2xl md:text-3xl font-semibold text-center md:text-left truncate">{title}</h1>
      <button
        onClick={toggleTheme}
        className="px-4 py-1 rounded bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-sm sm:text-base"
      >
        Toggle Theme
      </button>
    </header>
  );
}
