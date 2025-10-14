import { FaInstagram, FaPlay, FaRegPaperPlane } from "react-icons/fa";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { AiOutlineGlobal } from "react-icons/ai";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Connect() {
  const [selected, setSelected] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const openModal = (item: any) => {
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

  const activadednotice = ()=>{
    toast.success("ربات با موفقیت فعال شد",{
      position: "top-center",
      duration: 3000,
    });
    
  }

  const Connect = [
    { id: 1, name: "اینستاگرام", icon: <FaInstagram size={22} /> },
    { id: 2, name: "تلگرام", icon: <FaRegPaperPlane size={22} /> },
    { id: 3, name: "وبسایت", icon: <AiOutlineGlobal size={22}/> },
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
          <div className="flex flex-col mt-20 spece-y-5 md:flex-row items-center justify-center md:space-x-5 md:mt-30">
            {Connect.map((item) => (
              <div
                onClick={() => openModal(item)}
                key={item.id}
                className="flex flex-row m-2 items-center justify-between bg-gradient-to-r h-30 from-indigo-500/10 to-purple-500/10 backdrop-blur-md border border-purple-700/50 rounded-2xl w-80 py-5 px-3 shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_35px_rgba(99,102,241,0.25)] transition-all duration-300 ease-in-out hover:scale-[1.03] cursor-pointer"
              >
                <div className="flex flex-col justify-center text-gray-800 dark:text-gray-200">
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    جهت اتصال به {item.name} اینجا کلیک کنید
                  </p>
                </div>

                <div className="flex items-center justify-center bg-gradient-to-tr from-purple-600 to-purple-400 text-white p-3 rounded-xl shadow-md">
                  {item.icon}
                </div>
              </div>
            ))}

            {/* مودال */}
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
                    <div className="flex flex-col items-center justify-center w-full md:w-[45%] h-full mb-5 md:mb-0 ">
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
                    </div>

                    <div className="flex flex-col w-full md:w-[60%] h-full py-3">
                      <div>
                        <h2 className="hidden md:block text-2xl font-bold mb-3 text-sky-400">
                          اتصال به تلگرام
                        </h2>

                        <div className="flex flex-col-reverse md:flex-row items-stretch w-full md:max-w-sm gap-2">
                          <button onClick={activadednotice} className="bg-blue-500 hover:bg-blue-600 rounded-lg text-white px-4 py-2 text-sm transition cursor-pointer">
                            فعال سازی
                          </button>
                          <input
                            dir="ltr"
                            type="text"
                            placeholder="توکن خود را وارد کنید"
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
