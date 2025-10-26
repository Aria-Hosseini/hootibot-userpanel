import { FaInstagram, FaPlay, FaRegPaperPlane } from "react-icons/fa";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { AiOutlineGlobal } from "react-icons/ai";
import { FaWhatsapp } from "react-icons/fa6";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useConnection } from "../context/ConnectionContext";

export default function Connect() {
  const [selected, setSelected] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [token, setToken] = useState("");
  const [chatColor, setChatColor] = useState("#3B82F6");
  const [defaultLogo, setDefaultLogo] = useState(true);
  const [customLogo, setCustomLogo] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState("");

  const {
    isTelegramConnected,
    setIsTelegramConnected,
    isInstagramConnected,
    setIsInstagramConnected,
    isWebsiteConnected,
    setIsWebsiteConnected,
  } = useConnection();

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
    }" async></script>`;
    navigator.clipboard.writeText(scriptCode);
    toast.success("کد اسکریپت کپی شد", {
      position: "top-center",
      duration: 2000,
    });
  };

  const resetToDefault = () => {
    setChatColor("#3B82F6");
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
    { id: 3, name: "تلگرام", icon: <FaRegPaperPlane size={22} />, disabled: false },
    { id: 4, name: "وبسایت", icon: <AiOutlineGlobal size={22} />, disabled: false },
    { id: 1, name: "اینستاگرام", icon: <FaInstagram size={22} />, disabled: true },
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
                    backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.12)] ${!isDisabled && 'hover:scale-[1.03]'}`}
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
                    className="bg-zinc-900 text-white rounded-2xl w-[90%] max-w-[790px] md:w-[790px] h-[auto] md:h-[330px] flex flex-col md:flex-row-reverse items-center justify-between p-5 md:p-8 relative shadow-2xl border border-purple-500/30"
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
                            disabled={!token.trim()}
                            className={`rounded-lg text-white px-4 py-2 text-sm transition cursor-pointer ${
                              token.trim()
                                ? "bg-blue-500 hover:bg-blue-600"
                                : "bg-gray-600 cursor-not-allowed opacity-60"
                            }`}
                          >
                            فعال سازی
                          </button>

                          <input
                            dir="ltr"
                            type="text"
                            placeholder="توکن خود را وارد کنید"
                            value={token}
                            onChange={(e) => setToken(e.target.value)}
                            className="flex-1 bg-zinc-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-sky-400 text-gray-200 placeholder-gray-500"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col items-start mt-5 md:mt-5">
                        <ul
                          dir="rtl"
                          className="list-disc pr-5 text-sm text-gray-300 leading-6"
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
                    className="bg-zinc-900 text-white rounded-2xl w-[90%] max-w-[790px] md:w-[790px] h-auto md:h-[545px] flex flex-col md:flex-row-reverse items-center justify-between p-6 md:p-8 relative shadow-2xl border border-green-500/30 gap-6"
                  >
                    <div className="flex flex-col items-center justify-center w-full md:w-[45%]">
                      <div className="bg-gradient-to-tr from-green-500 to-emerald-400 w-full h-44 md:h-50 rounded-[13px] flex items-center justify-center shadow-lg overflow-hidden cursor-pointer relative">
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
                            src="/videos/website-demo.mp4"
                            className="w-full h-full object-cover rounded-[13px]"
                            autoPlay
                            controls
                            onEnded={() => setIsPlaying(false)}
                          />
                        )}
                      </div>
                      <span className="text-sm mt-3 text-gray-300">
                        آموزش نحوه فعال‌سازی
                      </span>
                    </div>

                    <div className="flex flex-col w-full md:w-[55%] h-full justify-between">
                      <div>
                        <h2 className="hidden md:block text-2xl font-bold mb-4 text-green-400">
                          اتصال به وبسایت
                        </h2>

                        <div className="flex flex-col-reverse md:flex-row items-stretch gap-2 mb-5">
                          <button
                            onClick={copyScriptCode}
                            className="bg-green-500 hover:bg-green-600 rounded-lg text-white px-4 py-2 text-sm transition cursor-pointer whitespace-nowrap"
                          >
                            کپی کد اسکریپت
                          </button>
                          <div className="flex-1 bg-zinc-800 border border-gray-700 rounded-lg px-3 py-2 overflow-y-auto h-20 text-sm text-gray-400 text-left overflow-x-auto">
                            {`<script src="https://cdn.example.com/chat-widget.js" data-color="${chatColor}" data-logo="${
                              defaultLogo ? "default" : "custom"
                            }" async></script>`}
                          </div>
                        </div>

                        <div className="flex flex-col md:flex-row gap-5 mb-5">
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
                              <span className="text-sm text-gray-300">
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
                                <label className="flex items-center gap-2 cursor-pointer">
                                  <input
                                    type="radio"
                                    checked={defaultLogo}
                                    onChange={() => setDefaultLogo(true)}
                                    className="text-green-500"
                                  />
                                  <span className="text-sm text-gray-300">
                                    پیش‌فرض
                                  </span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                  <input
                                    type="radio"
                                    checked={!defaultLogo}
                                    onChange={() => setDefaultLogo(false)}
                                    className="text-green-500"
                                  />
                                  <span className="text-sm text-gray-300">
                                    سفارشی
                                  </span>
                                </label>
                              </div>

                              {!defaultLogo && (
                                <div className="flex flex-col gap-2">
                                  <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-green-400/50 rounded-lg cursor-pointer bg-zinc-800/50 hover:bg-zinc-800 transition">
                                    <div className="flex flex-col items-center justify-center py-4">
                                      <svg
                                        className="w-8 h-8 mb-2 text-green-400"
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
                                      <p className="text-sm text-green-400">
                                        آپلود لوگو
                                      </p>
                                      <p className="text-xs text-gray-400 mt-1">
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

                        <div className="flex justify-start mb-5">
                          <button
                            onClick={resetToDefault}
                            className="text-green-400 hover:text-green-300 text-sm transition cursor-pointer border border-green-500/30 rounded-lg px-3 py-1"
                          >
                            بازگشت به پیش‌فرض
                          </button>
                        </div>

                        <div className="flex justify-center">
                          <button
                            onClick={activadednotice}
                            className="bg-green-500 hover:bg-green-600 rounded-lg w-full md:w-[95%] text-white px-4 py-2 text-sm transition cursor-pointer"
                          >
                            ثبت تنظیمات
                          </button>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-center">
                        <span
                          onClick={sendSupportRequest}
                          className="text-green-400 text-sm cursor-pointer hover:text-green-400/60 transition"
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