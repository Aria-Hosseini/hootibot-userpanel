import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { TbPrompt } from "react-icons/tb";
import { TfiStatsUp } from "react-icons/tfi";
import { BsDatabase } from "react-icons/bs";
import { FaInstagram, FaRegPaperPlane } from "react-icons/fa";
import { AiOutlineGlobal } from "react-icons/ai";
import { RiHistoryLine } from "react-icons/ri";
import { useEffect, useState } from "react";
import { IoCalendarNumber } from "react-icons/io5";
import { FaClock } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useConnection } from "../context/ConnectionContext";

export default function Dashboard() {
  const [time, setTime] = useState(new Date());
  const { isTelegramConnected, isInstagramConnected } = useConnection();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const today = new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "full",
  }).format(time);
  const currentTime = time.toLocaleTimeString("fa-IR");

  return (
    <div className="flex flex-col lg:flex-row-reverse select-none dark:bg-zinc-900 min-h-screen">
      <Sidebar />

      <div className="flex flex-col-reverse lg:flex-row flex-1" dir="rtl">
        <div className="flex-1 md:m-3  dark:bg-zinc-900 order-2 lg:order-1">
          <Header />
          <h2 className="text-2xl md:text-3xl font-bold p-4 sm:p-5 md:mt-1 dark:text-amber-50 text-center md:text-right">
            پنل مدیریت
          </h2>

          <div className="mx-2 sm:mx-5 mb-3 bg-[#C85CFF] shadow-[inset_0_4px_9px_rgba(0,0,0,0.3)] text-white p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0 text-center sm:text-right">
            <div className="text-base sm:text-lg font-semibold">
              خوش آمدید 👋 <span className="font-bold">کاربر عزیز</span>
            </div>
            <div className="text-sm sm:text-base">
              <p>
                <IoCalendarNumber className="inline ml-1" /> {today}
              </p>
              <p>
                <FaClock className="inline ml-1" /> ساعت: {currentTime}
              </p>
            </div>
          </div>

          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 w-full p-3 sm:p-5">
            <div className="flex flex-row items-center bg-gray-50 p-4 sm:p-5 rounded-2xl shadow-xl dark:bg-zinc-800 w-full h-auto sm:h-30">
              <div className="flex items-center justify-center bg-[#e6cff0] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                <RiHistoryLine size={24} className="text-[#ba51e7]" />
              </div>
              <div dir="rtl" className="mr-4 sm:mr-6">
                <h3 className="text-xl sm:text-2xl font-bold text-[#252525] dark:text-amber-50">
                  ۱۰ روز
                </h3>
                <p className="text-gray-800 text-xs sm:text-sm dark:text-amber-50">
                  زمان باقی مانده از اشتراک شما
                </p>
              </div>
            </div>

            <Link to={"/stats"} className="w-full">
              <div className="flex flex-row items-center transition bg-gray-50 hover:bg-gray-100 dark:hover:bg-zinc-700 p-4 sm:p-5 rounded-2xl shadow-xl dark:bg-zinc-800 w-full h-auto sm:h-30">
                <div className="flex items-center justify-center bg-[#e6cff0] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                  <TfiStatsUp size={24} className="text-[#ba51e7]" />
                </div>
                <div dir="rtl" className="mr-4 sm:mr-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#252525] dark:text-amber-50">
                    آمار
                  </h3>
                  <p className="text-gray-800 text-xs sm:text-sm dark:text-amber-50">
                    اطلاعات آماری ربات شما
                  </p>
                </div>
              </div>
            </Link>

            <div className="flex flex-row items-center transition bg-gray-50 hover:bg-gray-100 p-4 sm:p-5 rounded-2xl shadow-xl dark:bg-zinc-800 dark:hover:bg-zinc-700 w-full h-auto sm:h-30">
              <div className="flex items-center justify-center bg-[#e6cff0] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                <TbPrompt size={24} className="text-[#ba51e7]" />
              </div>
              <div dir="rtl" className="mr-4 sm:mr-6">
                <h3 className="text-xl sm:text-2xl font-bold text-[#252525] dark:text-amber-50">
                  تنظیم پرامپت
                </h3>
                <p className="text-gray-800 text-xs sm:text-sm dark:text-amber-50">
                  تنظیم لحن دستوری ربات
                </p>
              </div>
            </div>

            <div className="flex flex-row items-center transition bg-gray-50 hover:bg-gray-100 dark:hover:bg-zinc-700 p-4 sm:p-5 rounded-2xl shadow-xl dark:bg-zinc-800 w-full h-auto sm:h-30">
              <div className="flex items-center justify-center bg-[#e6cff0] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                <BsDatabase size={24} className="text-[#ba51e7]" />
              </div>
              <div dir="rtl" className="mr-4 sm:mr-6">
                <h3 className="text-xl sm:text-2xl font-bold text-[#252525] dark:text-amber-50">
                  اتصال به دیتابیس
                </h3>
                <p className="text-gray-800 text-xs sm:text-sm dark:text-amber-50">
                  اتصال ربات به داده های شما
                </p>
              </div>
            </div>
          </section>

          <section className="flex flex-col items-start justify-center gap-4 sm:gap-6 w-full p-3 sm:p-5">
            <div>
              <h3 className="text-gray-800 dark:text-gray-100 text-base sm:text-lg mr-2 sm:mr-10">
                وضعیت اتصال:
              </h3>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-center justify-center lg:justify-center gap-4 sm:gap-6 w-full">
              <div className="flex flex-row space-x-3 md:flex-row-reverse items-center sm:items-start bg-gray-50 p-2 sm:p-5 rounded-2xl shadow-2xl dark:bg-zinc-800 w-full sm:w-auto">
                <div className="flex items-center mr-25 justify-center bg-[#d4fffa] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                  <FaInstagram size={24} className="text-[#2A9D8F]" />
                </div>
                <div dir="rtl" className="ml-4 sm:ml-8">
                  <p className="text-gray-800 text-xs sm:text-sm font-bold dark:text-amber-50">
                    وضعیت اتصال به اینستاگرام
                  </p>
                  <span
                    className={`${
                      isInstagramConnected ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {isInstagramConnected ? "متصل" : "غیر متصل"}
                  </span>
                </div>
              </div>

              <div className="flex flex-row space-x-3 md:flex-row-reverse items-center sm:items-start bg-gray-50 p-4 sm:p-5 rounded-2xl shadow-2xl dark:bg-zinc-800 w-full sm:w-auto">
                <div className="flex items-center mr-23 justify-center bg-[#fff0e3] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                  <FaRegPaperPlane size={24} className="text-[#F4A261]" />
                </div>
                <div dir="rtl" className="ml-4 sm:ml-8">
                  <p className="text-gray-800 text-xs sm:text-sm font-bold dark:text-amber-50">
                    وضعیت اتصال به تلگرام
                  </p>
                  <span
                    className={`${
                      isTelegramConnected ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {isTelegramConnected ? "متصل" : "غیر متصل"}
                  </span>
                </div>
              </div>

              <div className="flex flex-row space-x-3 md:flex-row-reverse items-center sm:items-start bg-gray-50 p-4 sm:p-5 rounded-2xl shadow-2xl dark:bg-zinc-800 w-full sm:w-auto">
                <div className="flex items-center mr-23 justify-center bg-[#ebcff9] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                  <AiOutlineGlobal size={24} className="text-[#5A189A]" />
                </div>
                <div dir="rtl" className="ml-4 sm:ml-8">
                  <p className="text-gray-800 text-xs sm:text-sm font-bold dark:text-amber-50">
                    وضعیت اتصال به وبسایت
                  </p>
                  <h3 className="text-lg sm:text-2xl font-bold text-[#252525] dark:text-amber-50">
                    متصل
                  </h3>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
