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
import toast, { Toaster } from "react-hot-toast";

export default function Dashboard() {
  const [time, setTime] = useState(new Date());
  const { isTelegramConnected, isInstagramConnected, isWebsiteConnected } =
    useConnection();

  const [promt, setPromt] = useState(false);
  const [monitoring, setMonitoring] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [database, setDatabase] = useState(false);
  const [activeTab, setActiveTab] = useState<"faq" | "business" | "products">(
    "faq",
  );
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [userid, setUserid] = useState("");
  const [token, setToken] = useState("");

  // ✅ مشکل اصلی اینجا بود: باید true باشه تا مودال‌ها باز بشن
  const [hasSubscription, setHasSubscription] = useState(true); // changed from false to true

  const closeModal = () => {
    setMonitoring(false);
    setIsPlaying(false);
  };

  const activadednotice = () => {
    toast.success("مانیتورینگ با موفقیت فعال شد", {
      position: "top-center",
      duration: 3000,
    });
    setMonitoring(false);
  };

  const sendSupportRequest = () => {
    toast.success("درخواست شما برای پشتیبانی ارسال شد", {
      position: "top-center",
      duration: 3000,
    });
  };

  const databaseset = () => {
    toast.success("اطلاعات با موفقیت ذخیره شد", {
      position: "top-center",
      duration: 3000,
    });
  };

  const acceptPrompt = () => {
    toast.success("پرامپت با موفقیت ثبت شد", {
      position: "top-center",
      duration: 3000,
    });
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setUploading(false), 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const today = new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "full",
  }).format(time);
  const currentTime = time.toLocaleTimeString("fa-IR");

  const [isTokenValid, setIsTokenValid] = useState(false);
  const [isUserIdValid, setIsUserIdValid] = useState(false);

  const validateTelegramToken = (token: string): boolean => {
    if (!token || token.trim() === "") return false;
    const telegramTokenRegex = /^\d{8,10}:[a-zA-Z0-9_-]{35}$/;
    return telegramTokenRegex.test(token.trim());
  };

  const validateTelegramUserId = (userId: string): boolean => {
    if (!userId || userId.trim() === "") return false;
    const telegramUserIdRegex = /^\d+$/;
    const id = parseInt(userId.trim());
    return telegramUserIdRegex.test(userId.trim()) && id > 0;
  };

  useEffect(() => {
    setIsTokenValid(validateTelegramToken(token));
    setIsUserIdValid(validateTelegramUserId(userid));
  }, [token, userid]);

  const SubscriptionOverlay = () => (
    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10">
      <div className="text-white text-center p-4">
        <div className="text-lg font-bold mb-2">شما اشتراکی ندارید</div>
        <div className="text-sm">برای دسترسی نیاز به اشتراک دارید</div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row-reverse select-none dark:bg-zinc-900 min-h-screen">
      <Sidebar />

      <div className="flex flex-col-reverse lg:flex-row flex-1" dir="rtl">
        <div className="flex-1 md:m-3 dark:bg-zinc-900 order-2 lg:order-1">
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
            {/* آمار */}
            <div className="w-full relative">
              {!hasSubscription && <SubscriptionOverlay />}{" "}
              {/* changed condition */}
              <Link to="/stats" className="w-full">
                <div
                  className={`flex flex-row items-center transition bg-gray-50 hover:bg-gray-100 dark:hover:bg-zinc-700 p-4 sm:p-5 rounded-2xl md:shadow-xl dark:bg-zinc-800 w-full h-auto sm:h-30 ${
                    !hasSubscription ? "opacity-60 cursor-not-allowed" : "" // changed condition
                  }`}
                >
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
            </div>

            {/* تنظیم پرامپت */}
            <div className="relative">
              {!hasSubscription && <SubscriptionOverlay />}{" "}
              {/* changed condition */}
              <div
                onClick={() => {
                  if (hasSubscription) {
                    // changed condition
                    setPromt(true);
                  }
                }}
                className={`flex flex-row items-center transition cursor-pointer bg-gray-50 hover:bg-gray-100 p-4 sm:p-5 rounded-2xl md:shadow-xl dark:bg-zinc-800 dark:hover:bg-zinc-700 w-full h-auto sm:h-30 ${
                  !hasSubscription ? "opacity-60 cursor-not-allowed" : "" // changed condition
                }`}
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
            </div>

            {promt && (
              <div
                className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
                onClick={() => setPromt(false)}
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="dark:bg-zinc-900 bg-gray-100 dark:text-white text-gray-900 rounded-2xl w-[90%] max-w-[790px] md:w-[790px] h-auto md:h-[465px] flex flex-col md:flex-col items-center justify-between p-5 md:p-8 relative md:shadow-2xl border border-pink-500/30"
                >
                  <span className="hidden md:block text-2xl font-bold mb-2 text-[#C85CFF]">
                    تنظیم پرامپت
                  </span>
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
                    <div className="flex flex-col items-start mt-5 md:mt-5 w-full md:w-100">
                      <ul
                        dir="rtl"
                        className="list-disc pr-5 text-sm dark:text-gray-300 text-gray-800 leading-6"
                      >
                        <li>
                          هدف اصلی ربات رو به‌صورت واضح مشخص کن (مثلاً:
                          پاسخ‌گویی به سؤالات مشتریان یا تولید محتوا).
                        </li>
                        <li>
                          اگر محدودیت زمانی، زبانی یا فرمت خاصی داری حتماً بنویس
                          (مثلاً: پاسخ‌ها حداکثر ۵۰ کلمه باشن).
                        </li>
                        <li>
                          از جملات ساده، واضح و بدون ابهام استفاده کن تا مدل
                          بهتر متوجه خواسته‌ت بشه.
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col-reverse items-center justify-center w-full h-full py-3">
                    <div className="flex flex-col-reverse md:flex-row items-start w-full justify-center gap-2 mt-3">
                      <button
                        onClick={acceptPrompt}
                        className="bg-[#C85CFF] hover:bg-[#b953eb] rounded-lg w-full md:w-50 text-white px-4 py-2 text-sm transition cursor-pointer"
                      >
                        <Toaster />
                        ثبت
                      </button>
                    </div>
                    <div className="flex flex-col items-start w-full mt-5 md:mt-5">
                      <textarea
                        name=""
                        id=""
                        placeholder="وظیفه ربات چیست؟..."
                        className="w-full md:w-180 h-30 md:h-30 resize-none select-none p-1 rounded-lg bg-zinc-800 text-gray-100"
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

            {/* اتصال به دیتابیس */}
            <div className="relative">
              {!hasSubscription && <SubscriptionOverlay />}{" "}
              {/* changed condition */}
              <div
                onClick={() => {
                  if (hasSubscription) {
                    // changed condition
                    setDatabase(true);
                  }
                }}
                className={`flex flex-row items-center transition cursor-pointer bg-gray-50 hover:bg-gray-100 dark:hover:bg-zinc-700 p-4 sm:p-5 rounded-2xl md:shadow-xl dark:bg-zinc-800 w-full h-auto sm:h-30 ${
                  !hasSubscription ? "opacity-60 cursor-not-allowed" : "" // changed condition
                }`}
              >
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
            </div>

            {database && (
              <div
                className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
                onClick={() => setDatabase(false)}
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="bg-gray-100 dark:bg-zinc-900 text-gray-900 dark:text-white rounded-2xl w-[90%] max-w-[790px] md:w-[600px] flex flex-col items-center justify-between p-6 relative shadow-2xl border border-pink-500/30"
                >
                  <span className="hidden md:block text-2xl font-bold mb-3 text-[#C85CFF]">
                    اتصال به دیتابیس
                  </span>

                  <div className="w-full h-48 md:w-130 rounded-xl overflow-hidden bg-gradient-to-tr from-[#C85CFF] to-[#8c41b1] flex items-center justify-center relative">
                    {!isPlaying ? (
                      <div
                        className="flex flex-col items-center justify-center w-full h-full bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-all cursor-pointer"
                        onClick={() => setIsPlaying(true)}
                      >
                        <FaPlay size={40} className="text-white opacity-90" />
                      </div>
                    ) : (
                      <video
                        src="/videos/database-demo.mp4"
                        className="w-full h-full object-cover"
                        controls
                        autoPlay
                        onEnded={() => setIsPlaying(false)}
                      />
                    )}
                  </div>

                  <div className="flex justify-center mt-6 w-full">
                    <button
                      className={`px-5 py-2 text-sm font-medium rounded-lg transition cursor-pointer ${
                        activeTab === "faq"
                          ? "bg-[#C85CFF] text-white"
                          : "bg-zinc-800 text-gray-300 hover:bg-zinc-700"
                      }`}
                      onClick={() => setActiveTab("faq")}
                    >
                      سؤالات متداول
                    </button>
                    <button
                      className={`px-5 py-2 text-sm font-medium rounded-lg transition mx-2 cursor-pointer ${
                        activeTab === "business"
                          ? "bg-[#C85CFF] text-white"
                          : "bg-zinc-800 text-gray-300 hover:bg-zinc-700"
                      }`}
                      onClick={() => setActiveTab("business")}
                    >
                      اطلاعات کسب‌وکار
                    </button>
                    <button
                      className={`px-5 py-2 text-sm font-medium rounded-lg transition cursor-pointer ${
                        activeTab === "products"
                          ? "bg-[#C85CFF] text-white"
                          : "bg-zinc-800 text-gray-300 hover:bg-zinc-700"
                      }`}
                      onClick={() => setActiveTab("products")}
                    >
                      محصولات فروشگاه
                    </button>
                  </div>

                  <div className="w-full mt-5 p-4 bg-zinc-800 rounded-xl">
                    <p className="text-sm mb-3 text-gray-300 text-right">
                      {activeTab === "faq"
                        ? "فایل سؤالات متداول را آپلود کنید:"
                        : activeTab === "business"
                          ? "فایل اطلاعات کسب‌وکار را آپلود کنید:"
                          : "فایل محصولات فروشگاه را آپلود کنید:"}
                    </p>

                    <input
                      type="file"
                      accept=".xlsx,.xls"
                      onChange={handleUpload}
                      className="w-full text-sm file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#C85CFF] file:text-white file:cursor-pointer hover:file:bg-[#b953eb]"
                    />

                    {uploading && (
                      <div className="mt-4 w-full bg-zinc-700 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-[#C85CFF] h-3 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        ></div>
                      </div>
                    )}

                    {uploadProgress === 100 && (
                      <p className="text-xs text-green-400 mt-2 text-right">
                        فایل با موفقیت آپلود شد ✅
                      </p>
                    )}
                  </div>

                  <span
                    onClick={sendSupportRequest}
                    className="text-blue-500 text-sm cursor-pointer pt-3 hover:text-blue-500/50 transition"
                  >
                    درخواست راهنمایی از پشتیبانی
                  </span>

                  <button
                    onClick={databaseset}
                    className="bg-[#C85CFF] hover:bg-[#b953eb] rounded-lg w-full mt-6 cursor-pointer text-white px-4 py-2 text-sm transition"
                  >
                    ذخیره
                    <Toaster />
                  </button>

                  <button
                    onClick={() => setDatabase(false)}
                    className="absolute top-3 left-4 text-gray-400 hover:text-white text-xl cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {/* مانیتورینگ ربات */}
            <div className="relative">
              {!hasSubscription && <SubscriptionOverlay />}{" "}
              {/* changed condition */}
              <div
                onClick={() => {
                  if (hasSubscription) {
                    // changed condition
                    setMonitoring(true);
                  }
                }}
                className={`flex flex-row items-center cursor-pointer transition bg-gray-50 hover:bg-gray-100 dark:hover:bg-zinc-700 p-4 sm:p-5 rounded-2xl md:shadow-xl dark:bg-zinc-800 w-full h-auto sm:h-30 ${
                  !hasSubscription ? "opacity-60 cursor-not-allowed" : "" // changed condition
                }`}
              >
                <div className="flex items-center justify-center bg-[#e6cff0] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                  <LuMonitorDot size={24} className="text-[#ba51e7]" />
                </div>
                <div dir="rtl" className="mr-4 sm:mr-6">
                  <span className="text-xl sm:text-2xl font-bold text-[#252525] dark:text-amber-50">
                    مانیتورینگ ربات
                  </span>
                  <p className="text-gray-800 text-xs sm:text-sm dark:text-amber-50">
                    مشاهده لحظه ای پیام های ربات
                  </p>
                </div>
              </div>
            </div>

            {monitoring && (
              <div
                onClick={closeModal}
                className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="dark:bg-zinc-900 bg-gray-100 dark:text-white text-gray-900 rounded-2xl w-[90%] max-w-[790px] md:w-[790px] h-[auto] md:h-[430px] flex flex-col md:flex-row-reverse items-center justify-between p-5 md:p-8 relative shadow-2xl border border-purple-500/30"
                >
                  <div className="flex flex-col items-center justify-center w-full md:w-[45%] h-full mb-5 md:mb-0">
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
                          src="/videos/monitoring-demo.mp4"
                          className="w-full h-full object-cover rounded-[13px]"
                          autoPlay
                          controls
                          onEnded={() => setIsPlaying(false)}
                        />
                      )}
                    </div>
                    <span className="text-sm mt-3">
                      آموزش نحوه فعال سازی مانیتورینگ
                    </span>
                  </div>

                  <div className="flex flex-col w-full md:w-[60%] h-full py-3">
                    <div>
                      <span className="hidden md:block text-2xl font-bold mb-3 text-[#C85CFF]">
                        مانیتورینگ ربات
                      </span>

                      <div className="flex flex-col-reverse items-stretch w-full md:max-w-sm gap-2">
                        <button
                          onClick={activadednotice}
                          disabled={!isTokenValid || !isUserIdValid}
                          className={`rounded-lg text-white px-4 py-2 text-sm transition cursor-pointer ${
                            isTokenValid && isUserIdValid
                              ? "bg-[#C85CFF] hover:bg-[#aa4ed8]"
                              : "bg-gray-600 cursor-not-allowed opacity-60"
                          }`}
                        >
                          فعال سازی مانیتورینگ
                        </button>

                        <input
                          dir="ltr"
                          type="text"
                          placeholder="کلید API خود را وارد کنید"
                          value={token}
                          onChange={(e) => setToken(e.target.value)}
                          className={`flex-1 bg-zinc-800 border rounded-lg px-3 py-2 text-sm focus:outline-none text-gray-200 placeholder-gray-500 ${
                            token && !isTokenValid
                              ? "border-red-500 focus:border-red-500"
                              : "border-gray-700 focus:border-sky-400"
                          }`}
                        />
                        {token && !isTokenValid && (
                          <p className="text-red-400 text-xs text-right">
                            فرمت API Key نامعتبر است.
                          </p>
                        )}

                        <input
                          dir="ltr"
                          type="text"
                          placeholder="شناسه کاربری خود را وارد کنید"
                          value={userid}
                          onChange={(e) => setUserid(e.target.value)}
                          className={`flex-1 bg-zinc-800 border rounded-lg px-3 py-2 text-sm focus:outline-none text-gray-200 placeholder-gray-500 ${
                            userid && !isUserIdValid
                              ? "border-red-500 focus:border-red-500"
                              : "border-gray-700 focus:border-sky-400"
                          }`}
                        />
                        {userid && !isUserIdValid && (
                          <p className="text-red-400 text-xs text-right">
                            شناسه کاربری باید یک عدد مثبت باشد
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-start mt-5 md:mt-5">
                      <ul
                        dir="rtl"
                        className="list-disc pr-5 text-sm text-gray-800 dark:text-gray-300 leading-6"
                      >
                        <li>برای شروع، به پنل مدیریت ربات خود مراجعه کنید.</li>
                        <li>در بخش تنظیمات، گزینه API Keys را انتخاب کنید.</li>
                        <li>
                          کلید API دریافتی را در بخش بالا وارد و ذخیره کنید.
                        </li>
                        <li>
                          پس از فعال‌سازی، می‌توانید پیام‌ها را به صورت لحظه‌ای
                          مشاهده کنید.
                        </li>
                      </ul>
                    </div>
                    <div className="mt-3 flex items-center justify-center">
                      <span
                        onClick={sendSupportRequest}
                        className="text-blue-500 text-sm cursor-pointer hover:text-blue-500/50 transition"
                      >
                        درخواست فعال سازی از طریق پشتیبانی
                      </span>
                      <Toaster />
                    </div>
                  </div>

                  <button
                    onClick={closeModal}
                    className="absolute top-3 left-4 text-gray-400 hover:text-white text-xl cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {/* زمان باقی مانده از اشتراک */}
            <div className="flex flex-row items-center bg-gray-50 p-4 sm:p-5 rounded-2xl md:shadow-xl dark:bg-zinc-800 w-full h-auto sm:h-30">
              <div className="flex items-center justify-center bg-[#e6cff0] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                <RiHistoryLine size={24} className="text-[#ba51e7]" />
              </div>
              <div dir="rtl" className="mr-4 sm:mr-6">
                <h3 className="text-xl sm:text-2xl font-bold text-[#252525] dark:text-amber-50">
                  {hasSubscription ? "۱۰ روز" : "اشتراکی ندارید"}
                </h3>
                <p className="text-gray-800 text-xs sm:text-sm dark:text-amber-50">
                  {hasSubscription
                    ? "زمان باقی مانده از اشتراک شما"
                    : "لطفاً اشتراک خود را تمدید کنید"}
                </p>
              </div>
            </div>

            {/* بخش اتصال به crm به زودی */}
            <div className="flex flex-row items-center transition bg-gray-300/50 dark:hover:bg-zinc-600/50 p-4 sm:p-5 rounded-2xl md:shadow-xl dark:bg-zinc-700/60 w-full h-auto sm:h-30 cursor-not-allowed opacity-60">
              <div className="flex items-center justify-center bg-gray-300 w-12 h-12 sm:w-14 sm:h-14 rounded-[20px]">
                <BsTable size={24} className="text-gray-500" />
              </div>
              <div dir="rtl" className="mr-4 sm:mr-6">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-500 dark:text-gray-400">
                  اتصال به crm
                  <span className="text-gray-400 text-sm font-semibold mr-2">
                    (به زودی)
                  </span>
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm dark:text-gray-400">
                  دسترسی هوشمند به اطلاعات شما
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
                <div className="flex items-center justify-center bg-[#cfe8ff] w-12 h-12 sm:w-14 sm:h-14 rounded-[20px] shrink-0">
                  <FaRegPaperPlane size={24} className="text-[#2D72B2]" />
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
