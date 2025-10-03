import Sidebar from "../components/Sidebar";
import { useTheme } from "../context/ThemeContext";

export default function Setting() {
  const { theme, changeTheme } = useTheme();

  return (
    <div className="flex flex-row-reverse gap-6 items-center p-6 dark:bg-black">
      <Sidebar />

      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          className="sr-only peer"
          checked={theme === "dark"}
          onChange={changeTheme}
        />
        <div className="w-14 h-8 bg-gray-300 rounded-full peer peer-checked:bg-indigo-600 transition-colors"></div>
        <span className="absolute left-1 top-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform peer-checked:translate-x-6"></span>
        <span className="ml-3 text-gray-800 dark:text-gray-200">
          {theme === "dark" ? "دارک" : "لایت"}
        </span>
      </label>
    </div>
  );
}
