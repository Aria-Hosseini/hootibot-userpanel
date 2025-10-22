import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { TbPrompt } from "react-icons/tb";
import { BsDatabase } from "react-icons/bs";
import { FaInstagram, FaPlay, FaRegPaperPlane } from "react-icons/fa";
import { AiOutlineGlobal } from "react-icons/ai";
import { RiHistoryLine } from "react-icons/ri";
import { useEffect, useState } from "react";
import { IoCalendarNumber } from "react-icons/io5";
import { FaClock } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { LuMonitorDot } from "react-icons/lu";
import { AiOutlineBarChart } from "react-icons/ai";
import { BsTable } from "react-icons/bs";
import { useConnection } from "../context/ConnectionContext";

export default function Dashboard() {
  const [time, setTime] = useState(new Date());
  const { isTelegramConnected, isInstagramConnected ,isWebsiteConnected} = useConnection();

  const [promt, setPromt] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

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
            <div className="flex flex-row items-center bg-gray-50 p-4 sm:p-5 rounded-2xl md:shadow-xl dark:bg-zinc-800 w-full h-auto sm:h-30">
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
              <div className="flex flex-row items-center transition bg-gray-50 hover:bg-gray-100 dark:hover:bg-zinc-700 p-4 sm:p-5 rounded-2xl md:shadow-xl dark:bg-zinc-800 w-full h-auto sm:h-30">
                <div className="flex items-center justify-center bg-[#e6cff0] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                  <AiOutlineBarChart size={26} className="text-[#ba51e7]" />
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

            <div
              onClick={() => setPromt(true)}
              className="flex flex-row items-center transition cursor-pointer bg-gray-50 hover:bg-gray-100 p-4 sm:p-5 rounded-2xl md:shadow-xl dark:bg-zinc-800 dark:hover:bg-zinc-700 w-full h-auto sm:h-30"
            >
              <div className="flex items-center justify-center bg-[#e6cff0] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                <TbPrompt size={30} className="text-[#ba51e7]" />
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

            {promt && (
              <div
                className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
                onClick={() => setPromt(false)}
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="bg-zinc-900 text-white rounded-2xl w-[90%] max-w-[790px] md:w-[790px] h-auto md:h-[430px] flex flex-col md:flex-col items-center justify-between p-5 md:p-8 relative md:shadow-2xl border border-pink-500/30"
                >
                  <div className="flex flex-col md:flex-row-reverse items-center justify-between w-full md:w-full h-full mb-5 md:mb-0">
                    <div className="bg-gradient-to-tr from-[#C85CFF] to-[#8c41b1] w-full md:w-75 h-40 mt-5 rounded-[13px] flex items-center justify-center shadow-lg overflow-hidden cursor-pointer relative">
                      {!isPlaying ? (
                        <div
                          className="flex flex-col items-center justify-center w-full h-full bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-all"
                          onClick={() => setIsPlaying(true)}
                        >
                          <FaPlay size={40} className="text-white opacity-90" />
                        </div>
                      ) : (
                        <video
                          src="/videos/instagram-demo.mp4"
                          className="w-full h-full object-cover rounded-[13px]"
                          autoPlay
                          controls
                          onEnded={() => setIsPlaying(false)}
                        />
                      )}
                    </div>
                    <div className="flex flex-col items-start mt-5 md:mt-5">
                      <ul
                        dir="rtl"
                        className="list-disc pr-5 text-sm text-gray-300 leading-6"
                      >
                        <li>توضیحات پرامت ربات</li>
                        <li>توضیحات پرامت ربات</li>
                        <li>توضیحات پرامت ربات</li>
                        <li>توضیحات پرامت ربات</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col-reverse items-center justify-center w-full h-full py-3">
                    <div className="flex flex-col-reverse md:flex-row items-start w-full justify-center gap-2 mt-3">
                      <button className="bg-[#C85CFF] hover:bg-[#b953eb] rounded-lg w-full md:w-50 text-white px-4 py-2 text-sm transition cursor-pointer">
                        ثبت
                      </button>
                    </div>
                    <div className="flex flex-col items-start w-full mt-5 md:mt-5">
                      <textarea
                        name=""
                        id=""
                        placeholder="وظیفه ربات چیست؟..."
                        className="w-full md:w-180 h-30 md:h-30 resize-none select-none p-1 rounded-lg bg-zinc-800"
                      ></textarea>
                    </div>
                  </div>

                  <button
                    onClick={() => setPromt(false)}
                    className="absolute top-3 left-4 text-gray-400 hover:text-white text-xl cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-row items-center transition bg-gray-50 hover:bg-gray-100 dark:hover:bg-zinc-700 p-4 sm:p-5 rounded-2xl md:shadow-xl dark:bg-zinc-800 w-full h-auto sm:h-30">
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

            <div className="flex flex-row items-center transition bg-gray-50 hover:bg-gray-100 dark:hover:bg-zinc-700 p-4 sm:p-5 rounded-2xl md:shadow-xl dark:bg-zinc-800 w-full h-auto sm:h-30">
              <div className="flex items-center justify-center bg-[#e6cff0] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                <BsTable size={24} className="text-[#ba51e7]" />
              </div>
              <div dir="rtl" className="mr-4 sm:mr-6">
                <h3 className="text-xl sm:text-2xl font-bold text-[#252525] dark:text-amber-50">
                  اتصال به crm
                </h3>
                <p className="text-gray-800 text-xs sm:text-sm dark:text-amber-50">
                  دسترسی هوشمند به اطلاعات شما
                </p>
              </div>
            </div>

            <div className="flex flex-row items-center transition bg-gray-50 hover:bg-gray-100 dark:hover:bg-zinc-700 p-4 sm:p-5 rounded-2xl md:shadow-xl dark:bg-zinc-800 w-full h-auto sm:h-30">
              <div className="flex items-center justify-center bg-[#e6cff0] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                <LuMonitorDot size={24} className="text-[#ba51e7]" />
              </div>
              <div dir="rtl" className="mr-4 sm:mr-6">
                <h3 className="text-xl sm:text-2xl font-bold text-[#252525] dark:text-amber-50">
                  مانیتورینگ ربات
                </h3>
                <p className="text-gray-800 text-xs sm:text-sm dark:text-amber-50">
                  مشاهده لحظه ای پیام های ربات
                </p>
              </div>
            </div>
          </section>

          <section className="flex flex-col items-start justify-center gap-4 sm:gap-6 w-full p-3 sm:p-5">
            <div className="w-full flex justify-between items-center">
              <h3 className="text-gray-800 dark:text-gray-100 text-base sm:text-lg mr-1 sm:mr-10">
                وضعیت اتصال:
              </h3>
            </div>

            <div className="flex flex-col sm:flex-col md:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 w-full">
              <div className="flex flex-row-reverse items-center justify-between bg-gray-50 p-4 sm:p-5 rounded-2xl md:shadow-2xl dark:bg-zinc-800 w-full sm:w-[350px]">
                <div className="flex items-center justify-center bg-[#d4fffa] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px] shrink-0">
                  <FaInstagram size={24} className="text-[#2A9D8F]" />
                </div>
                <div dir="rtl" className="flex-1 mr-4">
                  <p className="text-gray-800 text-xs sm:text-sm font-bold dark:text-amber-50">
                    وضعیت اتصال به اینستاگرام
                  </p>
                  <span
                    className={`${
                      isInstagramConnected ? "text-green-400" : "text-red-400"
                    } text-sm`}
                  >
                    {isInstagramConnected ? "متصل" : "متصل نشده"}
                  </span>
                </div>
              </div>

              <div className="flex flex-row-reverse items-center justify-between bg-gray-50 p-4 sm:p-5 rounded-2xl md:shadow-2xl dark:bg-zinc-800 w-full sm:w-[350px]">
                <div className="flex items-center justify-center bg-[#fff0e3] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px] shrink-0">
                  <FaRegPaperPlane size={24} className="text-[#F4A261]" />
                </div>
                <div dir="rtl" className="flex-1 mr-4">
                  <p className="text-gray-800 text-xs sm:text-sm font-bold dark:text-amber-50">
                    وضعیت اتصال به تلگرام
                  </p>
                  <span
                    className={`${
                      isTelegramConnected ? "text-green-400" : "text-red-400"
                    } text-sm`}
                  >
                    {isTelegramConnected ? "متصل" : "متصل نشده"}
                  </span>
                </div>
              </div>

              <div className="flex flex-row-reverse items-center justify-between bg-gray-50 p-4 sm:p-5 rounded-2xl md:shadow-2xl dark:bg-zinc-800 w-full sm:w-[350px]">
                <div className="flex items-center justify-center bg-[#ebcff9] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px] shrink-0">
                  <AiOutlineGlobal size={24} className="text-[#5A189A]" />
                </div>
                <div dir="rtl" className="flex-1 mr-4">
                  <p className="text-gray-800 text-xs sm:text-sm font-bold dark:text-amber-50">
                    وضعیت اتصال به وبسایت
                  </p>
                  <span
                    className={`${
                      isWebsiteConnected ? "text-green-400" : "text-red-400"
                    } text-sm`}
                  >
                    {isWebsiteConnected ? "متصل" : "متصل نشده"}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
