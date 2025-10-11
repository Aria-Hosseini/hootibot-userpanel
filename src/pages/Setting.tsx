import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { useTheme } from "../context/ThemeContext";
import { FiSun,FiMoon} from "react-icons/fi";
import { LuUserCog } from "react-icons/lu";
import { PiDevices } from "react-icons/pi";
import { MdPassword } from "react-icons/md";

import { useState } from "react";
import UserInfo from "../components/setting/UserInfo";
import Devices from "../components/setting/Devices";
import ChangePassword from "../components/setting/ChangePassword";

export default function Setting() {
  const { theme, changeTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("userinfo"); 


  return (
    <div className="flex flex-row-reverse select-none">
      <Sidebar />
      <div className="flex flex-row flex-1 dark:bg-zinc-900" dir="rtl">
        <div className="h-100 flex-1 md:m-3 ">
          <Header />

          <div className="flex items-center justify-center mt-10">
            <div className="flex flex-row gap-10 text-gray-400 dark:text-gray-300">
              <button
                onClick={() => setActiveTab("userinfo")}
                className={`flex items-center gap-2 pb-2 border-b-2 transition-colors cursor-pointer ${
                  activeTab === "userinfo"
                    ? "border-[#C85CFF] text-[#9d46c9]"
                    : "border-transparent hover:text-[#9446bb]"
                }`}
              >
                <LuUserCog className="text-lg" />
                اطلاعات کاربری
              </button>

              <button
                onClick={() => setActiveTab("devices")}
                className={`flex items-center gap-2 pb-2 border-b-2 transition-colors cursor-pointer ${
                  activeTab === "devices"
                    ? "border-[#C85CFF] text-[#9d46c9]"
                    : "border-transparent hover:text-[#9446bb]"
                }`}
              >
                <PiDevices className="text-lg" />
                دستگاه‌ها
              </button>

              <button
                onClick={() => setActiveTab("password")}
                className={`flex items-center gap-2 pb-2 border-b-2 transition-colors cursor-pointer ${
                  activeTab === "password"
                    ? "border-[#C85CFF] text-[#9d46c9]"
                    : "border-transparent hover:text-[#9446bb]"
                }`}
              >
                <MdPassword className="text-lg" />
                تغییر رمز عبور
              </button>
            </div>
          </div>

          <div className="mt-10 px-6">

            {activeTab === "userinfo" && (
              <UserInfo />
            )}

            {activeTab === "devices" && (
              <Devices />
            )}

            {activeTab === "password" && (
              <ChangePassword />
            )}
          </div>

          <div className="flex flex-row items-center space-x-5">
            <div className="mt-20 ">
              <span className="dark:text-amber-50 mr-5">تغییر تم به </span>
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
