import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { useState } from "react";
import { FaClock, FaEnvelope } from "react-icons/fa";

export default function Tickets() {
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [message, setMessage] = useState("");

  type Ticket = {
    id: number;
    title: string;
    department: string;
    message: string;
    status: "open" | "answered" | "closed";
    date: string;
  };

  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [Modal, setModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !department || !message) {
      alert("لطفاً همه فیلدها را پر کنید.");
      return;
    }

    const newTicket: Ticket = {
      id: Date.now(),
      title,
      department,
      message,
      status: "open",
      date: new Date().toLocaleDateString("fa-IR"),
    };

    setTickets([newTicket, ...tickets]);
    alert("تیکت شما با موفقیت ارسال شد!");

    setTitle("");
    setDepartment("");
    setMessage("");
  };

  return (
    <div className="flex flex-row-reverse select-none min-h-screen dark:bg-zinc-900">
      <Sidebar />
      <div className="flex flex-row flex-1" dir="rtl">
        <div className="h-100 flex-1 md:m-3">
          <Header />
          <h2 className="text-2xl md:text-3xl font-bold p-5 md:mt-5 dark:text-amber-50 md:text-right">
            ارسال تیکت جدید
          </h2>

          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-zinc-800 rounded-2xl p-6 mx-5 mb-10 border border-gray-100 dark:border-zinc-700 shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
          >
            <div className="mb-4">
              <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2">
                عنوان تیکت
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="عنوان تیکت را وارد کنید..."
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-[#9042b8] focus:outline-none dark:bg-zinc-700 dark:text-white"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2">
                انتخاب دپارتمان
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-[#9042b8] focus:outline-none dark:bg-zinc-700 dark:text-white"
              >
                <option value="">یک دپارتمان انتخاب کنید</option>
                <option value="پشتیبانی">پشتیبانی</option>
                <option value="امور مالی">امور مالی</option>
                <option value="فنی">فنی</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2">
                متن تیکت
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="متن تیکت خود را بنویسید..."
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg resize-none focus:ring-2 focus:ring-[#9042b8] focus:outline-none dark:bg-zinc-700 dark:text-white"
              ></textarea>
            </div>

            <div className="text-left">
              <button
                type="submit"
                className="px-6 py-2 bg-[#C85CFF] hover:bg-[#a34ece] text-white rounded-lg font-semibold transition-all duration-200 cursor-pointer"
              >
                ارسال تیکت
              </button>
            </div>
          </form>

          <div className="mx-5 mb-10 bg-white dark:bg-zinc-800 shadow-lg rounded-2xl p-6 border border-gray-100 dark:border-zinc-700">
            <h3 className="text-2xl font-bold mb-5 dark:text-amber-50">
              لیست تیکت‌های شما
            </h3>

            {tickets.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-300 text-center">
                هنوز هیچ تیکتی ارسال نکرده‌اید.
              </p>
            ) : (
              <div className="flex flex-col gap-5">
                {tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="relative bg-purple-600 dark:from-zinc-700 dark:to-zinc-800 rounded-2xl p-5 inset-shadow-sm hover:shadow-xl transition-all duration-300 border border-indigo-100 dark:border-zinc-600 shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <FaEnvelope className="text-white dark:text-indigo-400 text-xl" />
                        <h4 className="text-lg font-semibold text-gray-100 dark:text-gray-100">
                          {ticket.title}
                        </h4>
                      </div>

                      <span
                        className={`px-3 py-1 rounded-md text-xs sm:text-sm font-semibold ${
                          ticket.status === "open"
                            ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200"
                            : ticket.status === "answered"
                            ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-800 dark:text-yellow-200"
                            : "bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-200"
                        }`}
                      >
                        {ticket.status === "open"
                          ? "باز"
                          : ticket.status === "answered"
                          ? "پاسخ داده شده"
                          : "بسته شده"}
                      </span>
                    </div>

                    <div className="text-gray-200 dark:text-gray-300 text-sm mb-3">
                      <span className="font-semibold text-gray-100 dark:text-indigo-400">
                        دپارتمان:
                      </span>{" "}
                      {ticket.department}
                    </div>

                    <div className="flex justify-between items-center mt-4 text-xs w-30 py-1 px-5 rounded-md bg-gray-200 text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <FaClock />
                        <span>{ticket.date}</span>
                      </div>
                    </div>
                    <div dir="ltr">
                      <button
                        onClick={() => setModal(true)}
                        className="bg-gray-200 py-1 px-4 rounded-md"
                      >
                        جزئیات
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {Modal && (
              <div className="fixed inset-0 flex items-center justify-center z-50">
                <div
                  className="absolute inset-0 bg-[#242424a4] bg-opacity-50 backdrop-blur-sm"
                  onClick={() => setModal(false)}
                ></div>

                <div className="relative bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl w-11/12 max-w-md p-6 z-10 transform animate-scaleIn">
                  <button
                    onClick={() => setModal(false)}
                    className="absolute top-3 right-3 text-gray-500 hover:text-red-500 transition-colors text-lg font-bold"
                  >
                    ✕
                  </button>

                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4 text-center">
                    جزئیات تیکت
                  </h3>
                  <div className="text-gray-700 dark:text-gray-300 space-y-3">
                    <p>
                      <span className="font-semibold text-indigo-500">
                        عنوان:
                      </span>
                    </p>
                    <p>
                      <span className="font-semibold text-indigo-500">
                        دپارتمان:
                      </span>
                    </p>
                    <p>
                      <span className="font-semibold text-indigo-500">
                        وضعیت:
                      </span>{" "}
                    </p>
                    <p className="border-r-4 border-indigo-400 pr-3 leading-relaxed"></p>
                  </div>

                  <div className="mt-6 text-center">
                    <button
                      onClick={() => setModal(false)}
                      className="px-5 py-2 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition-all shadow-md"
                    >
                      بستن
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
