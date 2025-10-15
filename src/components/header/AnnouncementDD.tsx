import { Link } from "react-router-dom";

export default function AnnouncementDD() {
    
  const notifications = [
    { id: 1, text: "اشتراک شما تمدید شد", date: "۱۴۰۴/۰۷/۲۲" },
    { id: 2, text: "پیام جدید از پشتیبانی", date: "۱۴۰۴/۰۷/۲۱" },
    { id: 3, text: "تسویه حساب انجام شد", date: "۱۴۰۴/۰۷/۲۰" },
    { id: 4, text: "به‌روزرسانی سیستم انجام شد", date: "۱۴۰۴/۰۷/۱۹" },
  ];

  return (
    <div
      className="absolute left-0 md:right-0 mt-3 w-80 bg-white dark:bg-zinc-900 shadow-xl 
          rounded-2xl overflow-hidden border border-gray-100 z-50 dark:border-purple-800 dark:shadow-zinc-900"
    >
      <div className="max-h-72 overflow-y-auto">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            className="px-4 py-3 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
              {notif.text}
            </p>
            <p className="text-xs text-gray-500 mt-1">{notif.date}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-200 dark:border-zinc-800 text-center">
        <Link to={"/announcement"}>
        <button
          className="w-full py-3 text-purple-600 font-semibold hover:bg-purple-50 
              dark:hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          مشاهده همه پیام‌ها
        </button>
        </Link>
      </div>
    </div>
  );
}
