import { useLocation, Link } from "react-router-dom";
import { FiSettings } from "react-icons/fi";
import { RiDashboard3Line } from "react-icons/ri";
import { IoLink } from "react-icons/io5";
import { PiBookOpenText } from "react-icons/pi";
import { IoPower } from "react-icons/io5";
import { LuCrown } from "react-icons/lu";
import { MdOutlineSupportAgent } from "react-icons/md";
import { AiOutlineBarChart } from "react-icons/ai";

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { label: "صفحه اصلی", href: "/", icon: <RiDashboard3Line size={20} /> },
    {
      label: "خرید اشتراک",
      href: "/subscribtion",
      icon: <LuCrown size={20} />,
    },
    { label: "اتصال به پلتفرم", href: "/connect", icon: <IoLink size={20} /> },
    { label: "آمار", href: "/stats", icon: <AiOutlineBarChart size={20} /> },
    {
      label: "تیکت ها",
      href: "/tickets",
      icon: <MdOutlineSupportAgent size={20} />,
    },
    { label: "راهنما", href: "/guide", icon: <PiBookOpenText size={20} /> },
  ];

  return (
    <div
      dir="rtl"
      className="hidden md:flex flex-col justify-between bg-white h-screen w-65 dark:bg-zinc-900 dark:border-l dark:border-[#C85CFF] "
    >
      <div>
        <a href="https://hootibot.ir/">
        <div className="flex items-center justify-center py-6">
          <img src="/imgs/hootibot.png" alt="logo hootibot" className="w-8 h-8"/>
          <h3 className="text-xl font-black dark:text-amber-50">
            <span className="text-[#5A189A]">هوتی</span> بات
          </h3>
        </div>
        </a>

        <ul className="flex flex-col space-y-3 mr-8 text-gray-600">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={`flex items-center gap-3 text-right px-2 py-3 rounded-sm transition w-50 dark:text-amber-50
                    ${
                      isActive
                        ? "bg-[#C85CFF] text-white shadow-md"
                        : "hover:text-[#5A189A]"
                    }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex flex-col items-start text-gray-600  border-t border-gray-300 ">
        <div className="flex flex-col items-start pt-4 mb-5 space-y-4 mr-8">
          <Link to={"/setting"}>
            <button className="flex items-center gap-3 hover:text-[#5A189A] cursor-pointer dark:text-amber-50">
              <FiSettings size={20} />
              <span>تنظیمات</span>
            </button>
          </Link>

          <button className="flex items-center gap-3 hover:text-[#5A189A] cursor-pointer dark:text-amber-50">
            <IoPower size={20} />
            <span>خروج از حساب کاربری</span>
          </button>
          <div className="flex items-center justify-center">
            <span className="text-xs text-gray-600/50 dark:text-gray-400/50 text-center mt-2 mr-15">
              version 1.0.0
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
