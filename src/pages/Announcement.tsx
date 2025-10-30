import { useEffect, useState } from "react";
import { FaEnvelope, FaEnvelopeOpen, FaTrash, FaCheck } from "react-icons/fa";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { useNotification } from "../context/NotificationContext";

export default function Announcement() {
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: "خرید اشتراک استارتاپی توسط کاربر علی رضایی",
      message:
        "کاربر علی رضایی اشتراک استارتاپی را با موفقیت خریداری کرد. این اشتراک شامل امکانات جدیدی برای دسترسی سریع‌تر به خدمات و پشتیبانی ویژه است.",
      date: "1404/07/22",
      time: "12:00",
      read: false,
    },
    {
      id: 2,
      title: "به‌روزرسانی سیستم اعلانات",
      message:
        "امکان جدید برای مشاهده سریع پیام‌ها اضافه شد. اکنون کاربران می‌توانند اعلان‌ها را از طریق منوی بالای داشبورد مشاهده کنند و بدون نیاز به رفرش صفحه وضعیت خوانده‌شده را تغییر دهند.",
      date: "1404/07/23",
      time: "09:30",
      read: false,
    },
    {
      id: 3,
      title: "افزایش اعتبار حساب",
      message:
        "کاربر مهسا احمدی مبلغ ۵۰ هزار تومان به اعتبار خود افزود. با این اعتبار جدید، او می‌تواند از تمامی امکانات پرمیوم بهره‌مند شود و سفارش‌های خود را سریع‌تر انجام دهد.",
      date: "1404/07/25",
      time: "16:45",
      read: false,
    },
  ]);

  const [selectedAnnouncement, setSelectedAnnouncement] = useState<any>(null);
  const { unreadCount, setUnreadCount } = useNotification();

  // 🧮 هر بار که وضعیت اعلان‌ها تغییر می‌کند، تعداد خوانده‌نشده‌ها را sync کن
  useEffect(() => {
    const unread = announcements.filter((a) => !a.read).length;
    setUnreadCount(unread);
  }, [announcements, setUnreadCount]);

  // ✅ تغییر وضعیت خوانده / نخوانده
  const toggleRead = (id: number) => {
    setAnnouncements((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, read: !a.read } : a
      )
    );
  };

  // ✅ حذف اعلان
  const deleteAnnouncement = (id: number) => {
    const confirmDelete = window.confirm("آیا از حذف این اعلان مطمئن هستید؟");
    if (confirmDelete) {
      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    }
  };

  // ✅ خواندن همه
  const markAllAsRead = () => {
    setAnnouncements((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  // ✅ باز کردن مودال و علامت‌گذاری به‌عنوان خوانده
  const openModal = (announcement: any) => {
    setSelectedAnnouncement(announcement);
    setAnnouncements((prev) =>
      prev.map((a) =>
        a.id === announcement.id ? { ...a, read: true } : a
      )
    );
  };

  const closeModal = () => setSelectedAnnouncement(null);

  // ✂️ کوتاه‌سازی متن
  const truncateText = (text: string, wordLimit: number) => {
    const words = text.split(" ");
    if (words.length <= wordLimit) return text;
    return words.slice(0, wordLimit).join(" ") + " ...";
  };

  return (
    <div className="flex flex-row-reverse select-none">
      <Sidebar />
      <div className="flex flex-row flex-1 dark:bg-zinc-900 min-h-screen" dir="rtl">
        <div className="h-100 flex-1 md:m-3">
          <Header />

          <div className="flex justify-between items-center px-5 mt-5">
            <h2 className="text-2xl md:text-3xl font-bold dark:text-amber-50 md:text-right">
              اعلانات{" "}
              {unreadCount > 0 && (
                <span className="text-sm bg-purple-600 text-white px-2 py-0.5 rounded-full ml-2">
                  {unreadCount}
                </span>
              )}
            </h2>
          </div>

          <div className="mt-3 mr-8">
            <button
              onClick={markAllAsRead}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg cursor-pointer text-sm md:text-base shadow-md transition-all duration-300"
            >
              خواندن همه
            </button>
          </div>

          <div className="flex flex-col gap-4 px-4 md:px-8 mt-5">
            {announcements.map((item) => (
              <div
                key={item.id}
                className={`flex items-center justify-between border rounded-xl p-3 md:p-4 cursor-pointer shadow-md ${
                  item.read
                    ? "bg-zinc-100 dark:bg-zinc-800 border-zinc-700 opacity-60"
                    : "bg-purple-50 dark:bg-zinc-700 border-purple-400"
                }  hover:shadow-lg`}
              >
                <div className="flex items-center gap-3 flex-1">
                  {item.read ? (
                    <FaEnvelopeOpen className="text-purple-500 text-lg md:text-xl" />
                  ) : (
                    <FaEnvelope className="text-purple-600 text-lg md:text-xl animate-pulse" />
                  )}

                  <div className="flex flex-col gap-1">
                    <h3
                      className={`font-bold text-sm md:text-base ${
                        item.read
                          ? "text-zinc-700 dark:text-zinc-200"
                          : "text-purple-700 dark:text-purple-300"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-300 leading-relaxed">
                      {item.message.split(" ").length >
                      (window.innerWidth < 768 ? 5 : 20) ? (
                        <>
                          {truncateText(
                            item.message,
                            window.innerWidth < 768 ? 5 : 20
                          )}
                          <button
                            onClick={() => openModal(item)}
                            className="text-purple-600 dark:text-purple-400 font-medium ml-2 underline cursor-pointer"
                          >
                            مشاهده کامل
                          </button>
                        </>
                      ) : (
                        item.message
                      )}
                    </p>

                    <div className="flex gap-2 text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                      <span>{item.date}</span>
                      <span>•</span>
                      <span>{item.time}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-2 ml-3 mr-2">
                  <button
                    onClick={() => toggleRead(item.id)}
                    className={`flex items-center gap-1 px-3 py-2 md:px-3 md:py-2 rounded-lg cursor-pointer text-xs md:text-xs font-medium transition-all duration-300 ${
                      item.read
                        ? "bg-zinc-300 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200"
                        : "bg-[#9810FA] hover:bg-[#8b0de4] text-white"
                    }`}
                  >
                    <FaCheck className="text-sm" />
                    <span>{item.read ? "خوانده شده" : "خوانده نشده"}</span>
                  </button>

                  <button
                    onClick={() => deleteAnnouncement(item.id)}
                    className="flex items-center gap-1 px-4 py-2 md:px-3 md:py-2 cursor-pointer rounded-lg bg-red-100 border border-red-500 hover:bg-red-500 hover:text-gray-50 text-red-500 text-xs font-medium transition-all duration-300"
                  >
                    <FaTrash className="text-sm" />
                    <span>حذف</span>
                  </button>
                </div>
              </div>
            ))}

            {announcements.length === 0 && (
              <div className="text-center text-zinc-500 dark:text-zinc-400 mt-10">
                اعلانی وجود ندارد
              </div>
            )}
          </div>
        </div>
      </div>

      {/* مودال */}
      {selectedAnnouncement && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="bg-white dark:bg-zinc-800 rounded-xl p-6 max-w-md w-11/12 text-right shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-purple-700 dark:text-purple-400 mb-3">
              {selectedAnnouncement.title}
            </h3>
            <p className="text-zinc-700 dark:text-zinc-200 leading-relaxed">
              {selectedAnnouncement.message}
            </p>
            <div className="flex justify-end mt-6">
              <button
                onClick={closeModal}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-all"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
