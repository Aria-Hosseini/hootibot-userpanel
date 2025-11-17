import { FaInstagram, FaPlay, FaRegPaperPlane } from "react-icons/fa";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { AiOutlineGlobal } from "react-icons/ai";
import { FaWhatsapp } from "react-icons/fa6";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useConnection } from "../context/ConnectionContext";
import { BsFillSendFill } from "react-icons/bs";
import { FiMaximize2, FiMinus, FiX } from "react-icons/fi";

export default function Connect() {
  const [selected, setSelected] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [token, setToken] = useState("");
  const [chatColor, setChatColor] = useState("#8B3BF6");
  const [defaultLogo, setDefaultLogo] = useState(true);
  const [customLogo, setCustomLogo] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [chatboxName, setChatboxName] = useState("چت با هوش مصنوعی");
  const [welcomeMessage, setWelcomeMessage] = useState(
    "سلام چطور می‌تونم بهتون کمک کنم؟"
  );

  const {
    isTelegramConnected,
    setIsTelegramConnected,
    isInstagramConnected,
    setIsInstagramConnected,
    isWebsiteConnected,
    setIsWebsiteConnected,
  } = useConnection();

  // تابع بررسی صحت توکن تلگرام
  const isValidTelegramToken = (token: string): boolean => {
    if (!token || token.trim() === "") return false;
    
    const tokenPattern = /^\d{5,15}:[A-Za-z0-9_-]{35}$/;
    return tokenPattern.test(token.trim());
  };

  const openModal = (item: any) => {
    if (item.name === "اینستاگرام" || item.name === "واتساپ") {
      return;
    }
    setSelected(item);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelected(null);
    setIsPlaying(false);
  };

  const sendSupportRequest = () => {
    toast.success("درخواست فعال سازی برای پشتیبانی ارسال شد", {
      position: "top-center",
      duration: 3000,
    });
  };

  const activadednotice = () => {
    // بررسی نهایی قبل از فعال‌سازی
    if (selected?.name === "تلگرام" && !isValidTelegramToken(token)) {
      toast.error("لطفاً یک توکن معتبر وارد کنید", {
        position: "top-center",
        duration: 3000,
      });
      return;
    }

    toast.success("ربات با موفقیت فعال شد", {
      position: "top-center",
      duration: 3000,
    });

    if (selected?.name === "تلگرام") setIsTelegramConnected(true);
    if (selected?.name === "اینستاگرام") setIsInstagramConnected(true);
    if (selected?.name === "وبسایت") setIsWebsiteConnected(true);
  };

  const copyScriptCode = () => {
    const scriptCode = `<script src="https://cdn.example.com/chat-widget.js" data-color="${chatColor}" data-logo="${
      defaultLogo ? "default" : "custom"
    }" data-name="${chatboxName}" data-welcome="${welcomeMessage}" async></script>`;
    navigator.clipboard.writeText(scriptCode);
    toast.success("کد اسکریپت کپی شد", {
      position: "top-center",
      duration: 2000,
    });
  };

  const resetToDefault = () => {
    setChatColor("#8B3BF6");
    setChatboxName("چت با هوش مصنوعی");
    setWelcomeMessage("سلام چطور می‌تونم بهتون کمک کنم؟");
    setDefaultLogo(true);
    setCustomLogo(null);
    setLogoPreview("");
    toast.success("تنظیمات به حالت پیشفرض بازگشت", {
      position: "top-center",
      duration: 2000,
    });
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("لطفاً یک فایل تصویری انتخاب کنید", {
          position: "top-center",
          duration: 3000,
        });
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        toast.error("حجم فایل باید کمتر از 2 مگابایت باشد", {
          position: "top-center",
          duration: 3000,
        });
        return;
      }

      setCustomLogo(file);

      const reader = new FileReader();
      reader.onload = (e) => {
        setLogoPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeCustomLogo = () => {
    setCustomLogo(null);
    setLogoPreview("");
  };

  const Connect = [
    {
      id: 3,
      name: "تلگرام",
      icon: <FaRegPaperPlane size={22} />,
      disabled: false,
    },
    {
      id: 4,
      name: "وبسایت",
      icon: <AiOutlineGlobal size={22} />,
      disabled: false,
    },
    {
      id: 1,
      name: "اینستاگرام",
      icon: <FaInstagram size={22} />,
      disabled: true,
    },
    { id: 2, name: "واتساپ", icon: <FaWhatsapp size={22} />, disabled: true },
  ];

  
  return (
    <div className="flex flex-row-reverse select-none">
      <Sidebar />
      <div className="flex flex-row flex-1 dark:bg-zinc-900" dir="rtl">
        <div className="h-100 flex-1 md:m-3">
          <Header />
          <h2 className="text-2xl md:text-3xl font-bold p-5 md:mt-5 dark:text-amber-50 md:text-right">
            اتصال به پلتفرم
          </h2>

          <div className="flex flex-col mt-20 md:flex-row items-center justify-center md:space-x-5 md:mt-30">
            {Connect.map((item) => {
              const isConnected =
                (item.name === "تلگرام" && isTelegramConnected) ||
                (item.name === "اینستاگرام" && isInstagramConnected) ||
                (item.name === "وبسایت" && isWebsiteConnected);

              const isDisabled = item.disabled;

              return (
                <div
                  onClick={() => openModal(item)}
                  key={item.id}
                  className={`relative flex flex-row m-2 items-center justify-between h-30 w-70 py-5 px-3 rounded-2xl transition-all duration-300 ease-in-out 
                    ${
                      isDisabled
                        ? "bg-gray-400/20 border border-gray-500/50 cursor-not-allowed opacity-60"
                        : isConnected
                        ? "bg-gradient-to-r from-green-500/20 to-emerald-500/10 border border-green-400 hover:shadow-[0_8px_35px_rgba(34,197,94,0.25)] cursor-pointer"
                        : "bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-purple-700/50 hover:shadow-[0_8px_35px_rgba(99,102,241,0.25)] cursor-pointer"
                    }
                    backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.12)] ${
                      !isDisabled && "hover:scale-[1.03]"
                    }`}
                >
                  <div className="flex flex-col justify-center text-gray-800 dark:text-gray-200">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      {item.name}
                      {isConnected && (
                        <span className="text-green-400 text-sm font-semibold">
                          (متصل)
                        </span>
                      )}
                      {isDisabled && (
                        <span className="text-gray-400 text-sm font-semibold">
                          (به زودی)
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {isDisabled
                        ? `اتصال ${item.name} `
                        : isConnected
                        ? `اتصال ${item.name} فعال است`
                        : `جهت اتصال به ${item.name} اینجا کلیک کنید`}
                    </p>
                  </div>

                  <div
                    className={`flex items-center justify-center p-3 rounded-xl shadow-md text-white
                    ${
                      isDisabled
                        ? "bg-gradient-to-tr from-gray-500 to-gray-400"
                        : isConnected
                        ? "bg-gradient-to-tr from-green-500 to-emerald-400"
                        : "bg-gradient-to-tr from-purple-600 to-purple-400"
                    }`}
                  >
                    {item.icon}
                  </div>

                  {isConnected && (
                    <div className="absolute bottom-2 right-3 text-xs text-green-400">
                      اتصال برقرار است
                    </div>
                  )}
                </div>
              );
            })}

            {/* مودال‌ها */}
            {isOpen && (
              <div
                onClick={closeModal}
                className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
              >
                {selected?.name === "تلگرام" ? (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="bg-gray-100 dark:bg-zinc-900 text-gray-900 dark:text-white rounded-2xl w-[90%] max-w-[790px] md:w-[790px] h-[auto] md:h-[330px] flex flex-col md:flex-row-reverse items-center justify-between p-5 md:p-8 relative shadow-2xl border border-purple-500/30"
                  >
                    <div className="flex flex-col items-center justify-center w-full md:w-[45%] h-full mb-5 md:mb-0">
                      <div className="bg-gradient-to-tr from-sky-500 to-blue-400 w-full md:w-75 h-40 mt-5 rounded-[13px] flex items-center justify-center shadow-lg overflow-hidden cursor-pointer relative">
                        {!isPlaying ? (
                          <div
                            className="flex flex-col items-center justify-center w-full h-full bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-all"
                            onClick={() => setIsPlaying(true)}
                          >
                            <FaPlay
                              size={40}
                              className="text-white opacity-90"
                            />
                          </div>
                        ) : (
                          <video
                            src="/videos/telegram-demo.mp4"
                            className="w-full h-full object-cover rounded-[13px]"
                            autoPlay
                            controls
                            onEnded={() => setIsPlaying(false)}
                          />
                        )}
                      </div>
                      <span className="text-sm mt-3">آموزش نحوه فعال سازی</span>
                    </div>

                    <div className="flex flex-col w-full md:w-[60%] h-full py-3">
                      <div>
                        <h2 className="hidden md:block text-2xl font-bold mb-3 text-sky-400">
                          اتصال به تلگرام
                        </h2>

                        <div className="flex flex-col-reverse md:flex-row items-stretch w-full md:max-w-sm gap-2">
                          <button
                            onClick={activadednotice}
                            disabled={!isValidTelegramToken(token)}
                            className={`rounded-lg text-white px-4 py-2 text-sm transition cursor-pointer ${
                              isValidTelegramToken(token)
                                ? "bg-blue-500 hover:bg-blue-600"
                                : "bg-gray-600 cursor-not-allowed opacity-60"
                            }`}
                          >
                            فعال سازی
                          </button>

                          <div className="flex-1 relative">
                            <input
                              dir="ltr"
                              type="text"
                              placeholder="توکن خود را وارد کنید"
                              value={token}
                              onChange={(e) => setToken(e.target.value)}
                              className="w-full bg-zinc-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-sky-400 text-gray-200 placeholder-gray-500"
                            />
                            {token && !isValidTelegramToken(token) && (
                              <div className=" md:absolute top-full right-0 mt-1 text-xs text-red-400">
                                فرمت توکن نامعتبر است
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-start mt-5 md:mt-5">
                        <ul
                          dir="rtl"
                          className="list-disc pr-5 text-sm text-gray-900 dark:text-gray-300 leading-6"
                        >
                          <li>
                            برای شروع، ربات BotFather را در تلگرام باز کنید.
                          </li>
                          <li>
                            با دستور <code>/newbot</code> یک ربات جدید بسازید.
                          </li>
                          <li>
                            توکن دریافتی را در بخش بالا وارد و ذخیره کنید.
                          </li>
                          <li>
                            پس از فعال‌سازی، ربات شما آماده دریافت پیام‌ها خواهد
                            بود.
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
                ) : selected?.name === "اینستاگرام" ? (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="bg-zinc-900 text-white rounded-2xl w-[90%] max-w-[790px] md:w-[790px] h-auto md:h-[330px] flex flex-col md:flex-row-reverse items-center justify-between p-5 md:p-8 relative shadow-2xl border border-pink-500/30"
                  >
                    <div className="flex flex-col items-center justify-center w-full md:w-[45%] h-full mb-5 md:mb-0">
                      <div className="bg-gradient-to-tr from-pink-500 to-rose-400 w-full md:w-75 h-40 mt-5 rounded-[13px] flex items-center justify-center shadow-lg overflow-hidden cursor-pointer relative">
                        {!isPlaying ? (
                          <div
                            className="flex flex-col items-center justify-center w-full h-full bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-all"
                            onClick={() => setIsPlaying(true)}
                          >
                            <FaPlay
                              size={40}
                              className="text-white opacity-90"
                            />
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
                      <span className="text-sm mt-3">آموزش نحوه فعال سازی</span>
                    </div>

                    <div className="flex flex-col w-full md:w-[60%] h-full py-3">
                      <div>
                        <h2 className="hidden md:block text-2xl font-bold mb-3 text-pink-400">
                          اتصال به اینستاگرام
                        </h2>

                        <div className="flex flex-col-reverse md:flex-row items-center justify-center w-full md:max-w-sm gap-2">
                          <button
                            onClick={activadednotice}
                            className="bg-pink-500 hover:bg-pink-600 rounded-lg w-full md:w-95 text-white px-4 py-2 text-sm transition cursor-pointer"
                          >
                            اتصال
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-start mt-5 md:mt-5">
                        <ul
                          dir="rtl"
                          className="list-disc pr-5 text-sm text-gray-300 leading-6"
                        >
                          <li>برای شروع، وارد Facebook Developer شوید.</li>
                          <li>
                            یک App جدید برای Instagram Basic Display بسازید.
                          </li>
                          <li>
                            توکن دسترسی (Access Token) را کپی کرده و در بالا
                            وارد کنید.
                          </li>
                          <li>
                            پس از فعال‌سازی، ربات به حساب اینستاگرام شما متصل
                            می‌شود.
                          </li>
                        </ul>
                      </div>
                      <div className="mt-3 flex items-center justify-center">
                        <span
                          onClick={sendSupportRequest}
                          className="text-pink-400 text-sm cursor-pointer hover:text-pink-400/60 transition"
                        >
                          درخواست راهنمایی از پشتیبانی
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
                ) : selected?.name === "وبسایت" ? (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="bg-gray-100 dark:bg-zinc-900 text-gray-900 dark:text-white rounded-2xl w-[90%] max-w-[900px] md:w-[900px] overflow-y-auto h-165 md:h-[650px] flex flex-col items-center justify-between p-6 md:p-8 relative shadow-2xl border border-[#c95cff49] gap-3"
                  >
                    <h2 className="text-2xl font-bold mb-3 text-[#C85CFF] text-center w-full">
                      اتصال به وبسایت
                    </h2>

                    <div className="w-full flex flex-col-reverse md:flex-row items-center justify-center gap-5 md:gap-24">
                      <div className=" w-[320px] md:w-[290px] bg-white rounded-xl shadow-2xl border border-purple-500/40 overflow-hidden flex flex-col">
                        <div
                          className="text-white flex items-center justify-between p-3 rounded-t-xl"
                          style={{ backgroundColor: chatColor }}
                        >
                          <h2 className="text-sm font-semibold">
                            {chatboxName}
                          </h2>
                          <div className="flex items-center gap-2 text-lg">
                            <FiMaximize2 className="opacity-80 " />
                            <FiMinus className="opacity-80 " />
                            <FiX className="opacity-80" />
                          </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 ">
                          <div className="flex justify-start">
                            <div className="px-4 py-2 rounded-2xl text-sm max-w-[80%] bg-white  text-gray-900 shadow">
                              {welcomeMessage}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 p-3 border-t border-gray-200 ">
                          <input
                            disabled
                            type="text"
                            placeholder="چیزی بنویسید..."
                            className="flex-1 px-3 py-2 text-sm rounded-xl border border-gray-300  opacity-60 "
                          />
                          <button
                            disabled
                            className="bg-purple-700 hover:bg-purple-700/80 text-amber-50 px-2 py-1 rounded-md text-sm cursor-not-pointer"
                            style={{ backgroundColor: chatColor }}
                          >
                            ارسال
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-center justify-center">
                        <div className="bg-gradient-to-tr from-[#C85CFF] to-[#8c41b1] w-80 h-52 md:h-49 rounded-[13px] flex items-center justify-center shadow-lg overflow-hidden cursor-pointer relative">
                          {!isPlaying ? (
                            <div
                              className="flex flex-col items-center justify-center w-full h-full rounded-[13px] bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-all"
                              onClick={() => setIsPlaying(true)}
                            >
                              <FaPlay
                                size={40}
                                className="text-white opacity-90"
                              />
                            </div>
                          ) : (
                            <video
                              src="/videos/website-demo.mp4"
                              className="w-full h-full object-cover rounded-[13px]"
                              autoPlay
                              controls
                              onEnded={() => setIsPlaying(false)}
                            />
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-5 w-full mt-8">
                      <div className="flex-1">
                        <label className="block text-sm text-gray-400 mb-2">
                          نام چت باکس
                        </label>
                        <input
                          type="text"
                          placeholder="مثلا : هوتی بات"
                          value={chatboxName}
                          onChange={(e) => setChatboxName(e.target.value)}
                          className="w-full bg-zinc-800 border placeholder:text-sm placeholder:text-gray-300/40 border-gray-700 rounded-lg px-3 py-2 text-white"
                        />
                      </div>

                      <div className="flex-2">
                        <label className="block text-sm text-gray-400 mb-2">
                          متن خوش‌آمدگویی
                        </label>
                        <input
                          type="text"
                          placeholder="پیام خوش‌آمدگویی را وارد کنید"
                          value={welcomeMessage}
                          onChange={(e) => setWelcomeMessage(e.target.value)}
                          className="w-full bg-zinc-800 border placeholder:text-sm placeholder:text-gray-300/40 border-gray-700 rounded-lg px-3 py-2 text-white"
                        />
                      </div>

                      <div className="flex-1">
                        <label className="block text-sm text-gray-400 mb-2">
                          رنگ چت باکس
                        </label>
                        <div className="flex items-center gap-3">
                          <input
                            type="color"
                            value={chatColor}
                            onChange={(e) => setChatColor(e.target.value)}
                            className="w-10 h-10 cursor-pointer bg-transparent border-none rounded"
                          />
                          <span className="text-sm text-gray-900 dark:text-gray-300">
                            {chatColor}
                          </span>
                        </div>
                      </div>

                      <div className="flex-1">
                        <label className="block text-sm text-gray-400 mb-2">
                          لوگو چت باکس
                        </label>
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center gap-4">
                            <label
                              className={`flex items-center gap-2 cursor-pointer px-3 py-1 rounded-full border transition-colors duration-200 ${
                                defaultLogo
                                  ? "bg-[#C85CFF] text-white border-[#C85CFF]"
                                  : "bg-gray-800 text-gray-300 border-gray-600"
                              }`}
                              onClick={() => setDefaultLogo(true)}
                            >
                              <span className="text-sm">پیش‌فرض</span>
                            </label>
                            <label
                              className={`flex items-center gap-2 cursor-pointer px-3 py-1 rounded-full border transition-colors duration-200 ${
                                !defaultLogo
                                  ? "bg-[#C85CFF] text-white border-[#C85CFF]"
                                  : "bg-gray-800 text-gray-300 border-gray-600"
                              }`}
                              onClick={() => setDefaultLogo(false)}
                            >
                              <span className="text-sm">سفارشی</span>
                            </label>
                          </div>

                          {!defaultLogo && (
                            <div className="flex flex-col gap-2">
                              <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-[#C85CFF] rounded-lg cursor-pointer bg-zink-800 dark:bg-zinc-800/50 dark:hover:bg-zinc-800 transition">
                                <div className="flex flex-col items-center justify-center py-4">
                                  <svg
                                    className="w-8 h-8 mb-2 text-[#C85CFF]"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 20 16"
                                  >
                                    <path
                                      stroke="currentColor"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                                    />
                                  </svg>
                                  <p className="text-sm text-[#C85CFF]">
                                    آپلود لوگو
                                  </p>
                                  <p className="text-xs dark:text-gray-400 mt-1 text-gray-900">
                                    PNG, JPG, SVG (حداکثر 2MB)
                                  </p>
                                </div>
                                <input
                                  type="file"
                                  className="hidden"
                                  accept="image/*"
                                  onChange={handleLogoUpload}
                                />
                              </label>

                              {logoPreview && (
                                <div className="flex items-center justify-between p-2 bg-zinc-800 rounded-lg">
                                  <div className="flex items-center gap-2">
                                    <img
                                      src={logoPreview}
                                      alt="لوگو سفارشی"
                                      className="w-8 h-8 object-cover rounded"
                                    />
                                    <span className="text-sm text-gray-300">
                                      لوگو آپلود شده
                                    </span>
                                  </div>
                                  <button
                                    onClick={removeCustomLogo}
                                    className="text-red-400 hover:text-red-300 text-sm"
                                  >
                                    حذف
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-start w-full">
                      <button
                        onClick={resetToDefault}
                        className="text-[#C85CFF] hover:text-[#a24dcd] text-sm transition cursor-pointer border border-[#C85CFF] rounded-lg px-3 py-1"
                      >
                        بازگشت به پیش‌فرض
                      </button>
                    </div>
                    <div className="w-full mt-5">
                      <div className="flex flex-col-reverse md:flex-row items-stretch gap-2 mb-5">
                        <button
                          onClick={copyScriptCode}
                          className="bg-[#C85CFF] hover:bg-[#a54ed0] rounded-lg text-white px-4 py-2 text-sm transition cursor-pointer whitespace-nowrap"
                        >
                          کپی کد اسکریپت
                        </button>

                        <div className="flex-1 bg-zinc-800 border border-gray-700 rounded-lg px-3 py-2 overflow-y-auto h-24 text-sm text-gray-400 text-left overflow-x-auto">
                          <pre className="whitespace-pre-wrap break-all">
                            {`<script
                              src="https://cdn.example.com/chat-widget.js"
                              data-color="${chatColor}"
                              data-logo="${defaultLogo ? "default" : "custom"}"
                              data-name="${chatboxName}"
                              data-welcome="${welcomeMessage}"
                              async
                              ></script>`}
                          </pre>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-center w-full">
                      <span
                        onClick={sendSupportRequest}
                        className="text-blue-500 text-sm cursor-pointer hover:text-blue-400 transition"
                      >
                        درخواست راهنمایی از پشتیبانی
                      </span>
                      <Toaster />
                    </div>

                    <div className="flex justify-center w-full">
                      <button
                        onClick={activadednotice}
                        className="bg-[#C85CFF] hover:bg-[#9947c3] rounded-lg w-full text-white px-4 py-2 text-sm transition cursor-pointer"
                      >
                        ثبت تنظیمات
                      </button>
                    </div>

                    <button
                      onClick={closeModal}
                      className="absolute top-3 left-4 text-gray-400 hover:text-white text-xl cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="bg-zinc-800 text-white p-6 rounded-2xl w-11/12 max-w-96 shadow-2xl relative animate-fadeIn md:w-96"
                  >
                    <button
                      onClick={closeModal}
                      className="absolute top-2 right-3 text-gray-400 hover:text-white text-xl"
                    >
                      ✕
                    </button>
                    <h2 className="text-2xl font-bold mb-2">
                      {selected?.name}
                    </h2>
                    <p className="text-gray-400 mb-4">
                      شما روی کارت {selected?.name} کلیک کردید
                    </p>
                    <button
                      onClick={closeModal}
                      className="w-full py-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl hover:opacity-90 transition"
                    >
                      بستن
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}