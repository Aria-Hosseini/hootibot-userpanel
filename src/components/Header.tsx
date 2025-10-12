import { useState } from "react";
import { NavLink } from "react-router-dom";
import { IoIosSearch } from "react-icons/io";
import { FaUser, FaBell } from "react-icons/fa";
import { FiMenu, FiX, FiSettings } from "react-icons/fi";
import { RiDashboard3Line } from "react-icons/ri";
import { IoLink, IoPower } from "react-icons/io5";
import { PiBookOpenText } from "react-icons/pi";
import { LuCrown } from "react-icons/lu";
import { MdOutlineSupportAgent } from "react-icons/md";
import { FaCrown } from "react-icons/fa";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { path: "/", label: "داشبورد", icon: <RiDashboard3Line /> },
    { path: "/subscribtion", label: "اشتراک‌ها", icon: <LuCrown /> },
    { path: "/connect", label: "اتصال به پلتفرم", icon: <IoLink /> },
    { path: "/tickets", label: "تیکت‌ها", icon: <MdOutlineSupportAgent /> },
    { path: "/guide", label: "راهنما", icon: <PiBookOpenText /> },
    { path: "/setting", label: "تنظیمات", icon: <FiSettings /> },
  ];

  return (
    <>
      {/* هدر دسکتاپ*/}
      <header className="w-210 hidden md:block" dir="rtl">
        <div className="flex flex-row justify-between items-center bg-[#FFFFFF] px-4 dark:bg-zinc-900">
          <div className="flex items-center gap-3 mr-30">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-200">
              <FaUser className="text-neutral-600" />
            </div>

            <div className="flex items-center gap-2">
              <span className="font-sm text-gray-800 font-bold dark:text-amber-50">
                ایلیا رضایی
              </span>
              <FaCrown className="text-yellow-400 text-lg" />
              <div className="mr-5">
                <FaBell className="text-purple-600 text-lg cursor-pointer" />
              </div>
            </div>
          </div>

          <div className="flex flex-row items-center bg-neutral-100 px-2 py-1 w-80 border border-neutral-300 rounded-2xl dark:bg-zinc-800">
            <IoIosSearch className="dark:text-amber-50" />
            <input
              dir="rtl"
              type="text"
              placeholder="جستجو"
              className="text-sm px-11 focus:outline-none bg-neutral-100 dark:text-amber-50 dark:bg-zinc-800"
            />
          </div>
        </div>
      </header>
      {/* هدر موبایل */}
      <header className="w-full block md:hidden relative" dir="rtl">
        <div className="flex flex-row items-center justify-between px-4 py-3 bg-white dark:bg-zinc-900 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="p-2 rounded-full bg-neutral-200 dark:bg-zinc-800"
            >
              <FiMenu
                className="text-neutral-600 dark:text-amber-50"
                size={20}
              />
            </button>
            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-neutral-200 dark:bg-zinc-800">
              <FaUser className="text-neutral-600 text-sm dark:text-amber-50" />
            </div>
            <span className="text-sm font-bold text-gray-800 dark:text-amber-50">
              ایلیا رضایی
            </span>
            <FaCrown className="text-yellow-400 text-base" />
          </div>

          <FaBell className="text-purple-600 text-base cursor-pointer" />
        </div>
        {/* منوی موبایل */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white dark:bg-zinc-900 shadow-xl transform transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          } z-70 flex flex-col justify-between`}
        >
          <div>
            <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-zinc-700">
              <h2 className="font-bold text-gray-800 dark:text-amber-50 text-lg">
                منو
              </h2>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-full bg-neutral-200 dark:bg-zinc-800"
              >
                <FiX
                  className="text-neutral-600 dark:text-amber-50"
                  size={20}
                />
              </button>
            </div>

            <nav className="flex flex-col gap-3 p-4 text-gray-700 dark:text-amber-50">
              {menuItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                      isActive
                        ? "bg-purple-600 text-white dark:bg-purple-500"
                        : "hover:bg-neutral-200 dark:hover:bg-zinc-800"
                    }`
                  }
                >
                  {item.icon}
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="p-4 border-t border-neutral-200 dark:border-zinc-700 flex flex-col gap-2">
            <button className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-red-600 transition-all cursor-pointer">
              <IoPower size={18} />
              خروج از حساب کاربری
            </button>
            <span className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
              version 1.0.0
            </span>
          </div>
        </div>

        {menuOpen && (
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/40 z-40"
          ></div>
        )}
      </header>
    </>
  );
}
