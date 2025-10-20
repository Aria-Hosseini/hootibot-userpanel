import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { LuUserCog } from "react-icons/lu";
import { PiDevices } from "react-icons/pi";
import { MdPassword } from "react-icons/md";

import { useState } from "react";
import UserInfo from "../components/setting/UserInfo";
import Devices from "../components/setting/Devices";
import ChangePassword from "../components/setting/ChangePassword";

export default function Setting() {
  const [activeTab, setActiveTab] = useState("userinfo");

  return (
    <div className="flex flex-row-reverse select-none">
      <Sidebar />
      <div className="flex flex-row flex-1 dark:bg-zinc-900" dir="rtl">
        <div className="h-100 flex-1 md:m-3">
          <Header />

          <div className="flex items-center justify-center mt-10">
            <div className="flex flex-row gap-10 text-gray-400 dark:text-gray-300">
              <button
                onClick={() => setActiveTab("userinfo")}
                className={`flex items-center gap-2 pb-2 border-b-2 transition-colors cursor-pointer text-[12px] md:text-[15px] ${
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
                className={`flex items-center gap-2 pb-2 border-b-2 transition-colors cursor-pointer text-[12px] md:text-[15px] ${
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
                className={`flex items-center gap-2 pb-2 border-b-2 transition-colors cursor-pointer text-[12px] md:text-[15px] ${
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

          <div className="mt-10 pb-5 px-6">
            {activeTab === "userinfo" && <UserInfo />}

            {activeTab === "devices" && <Devices />}

            {activeTab === "password" && <ChangePassword />}
          </div>

        </div>
      </div>
    </div>
  );
}
