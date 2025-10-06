import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { useTheme } from "../context/ThemeContext";
import { FiSun, FiMoon } from "react-icons/fi";

export default function Setting() {
  const { theme, changeTheme } = useTheme();

  return (
    <div className="flex flex-row-reverse select-none">
      <Sidebar />
      <div className="flex flex-row flex-1 dark:bg-zinc-900" dir="rtl">
        <div className="h-100 flex-1 md:m-3">
          <Header />
          <div className="flex flex-row items-center space-x-5">
            <div className="mt-20 ">
              <span className="dark:text-amber-50  ">تغییر تم به </span>
            </div>

            <div>
            <button
            onClick={changeTheme}
            className="flex items-center gap-2 px-4 py-2 rounded-xl transition-colors 
                       bg-gray-200 dark:bg-zinc-800 text-gray-800 dark:text-gray-200
                       hover:bg-gray-300 dark:hover:bg-zinc-700 shadow-md mt-20 cursor-pointer"
            >
            {theme === "dark" ? (
              <>
                <FiSun className="text-yellow-400 text-xl" />
                <span>لایت</span>
              </>
            ) : (
              <>
                <FiMoon className="text-indigo-600 text-xl" />
                <span>دارک</span>
              </>
            )}
            </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
