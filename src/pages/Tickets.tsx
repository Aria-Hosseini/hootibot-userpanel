import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { useState } from "react";
import { FaClock, FaEnvelope, FaPlus } from "react-icons/fa";

export default function Tickets() {
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [message, setMessage] = useState("");
  const [replyMessage, setReplyMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "open" | "answered" | "closed"
  >("all");

  type Ticket = {
    id: number;
    title: string;
    department: string;
    message: string;
    status: "open" | "answered" | "closed";
    date: string;
    replies: {
      id: number;
      message: string;
      date: string;
      isAdmin: boolean;
    }[];
  };

  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: 1,
      title: "مشکل در اتصال به چت بات",
      department: "فنی",
      message: "چت بات به درستی به پیام‌رسان متصل نمی‌شود...",
      status: "answered",
      date: "۱۴۰۲/۱۰/۲۰",
      replies: [
        {
          id: 1,
          message: "سلام. لطفاً API key خود را بررسی کنید.",
          date: "۱۴۰۲/۱۰/۲۱",
          isAdmin: true,
        },
        {
          id: 2,
          message: "سلام. لطفاً API key خود را بررسی کنید.",
          date: "۱۴۰۲/۱۰/۲۱",
          isAdmin: false,
        },
        {
          id: 3,
          message: "سلام. لطفاً API key خود را بررسی کنید.",
          date: "۱۴۰۲/۱۰/۲۱",
          isAdmin: false,
        },
        {
          id: 3,
          message: "سلام. لطفاً API key خود را بررسی کنید.",
          date: "۱۴۰۲/۱۰/۲۱",
          isAdmin: false,
        },
        {
          id: 3,
          message: "سلام. لطفاً API key خود را بررسی کنید.",
          date: "۱۴۰۲/۱۰/۲۱",
          isAdmin: false,
        },
        {
          id: 3,
          message: "سلام. لطفاً API key خود را بررسی کنید.",
          date: "۱۴۰۲/۱۰/۲۱",
          isAdmin: false,
        },
      ],
    },
  ]);

  const [isTicketDetailActive, setIsTicketDetailActive] = useState(false);
  const [isTicketFormActive, setIsFormActive] = useState(false);
  const [isReplyFormActive, setIsReplyFormActive] = useState(false);
  const [activeTicket, setActiveTicket] = useState(0);

  const ticketData = tickets.find((item) => item.id === activeTicket);

  // Filter tickets by search and status
  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.title.includes(searchTerm) ||
      ticket.department.includes(searchTerm) ||
      ticket.message.includes(searchTerm);

    const matchesStatus =
      statusFilter === "all" || ticket.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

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
      replies: [],
    };

    setTickets([newTicket, ...tickets]);
    alert("تیکت شما با موفقیت ارسال شد!");

    setIsFormActive(false);
    setTitle("");
    setDepartment("");
    setMessage("");
  };

  const handleReply = (ticketId: number) => {
    if (!replyMessage.trim()) return;

    setTickets(
      tickets.map((ticket) =>
        ticket.id === ticketId
          ? {
              ...ticket,
              replies: [
                ...ticket.replies,
                {
                  id: Date.now(),
                  message: replyMessage,
                  date: new Date().toLocaleDateString("fa-IR"),
                  isAdmin: false,
                },
              ],
              status: "open",
            }
          : ticket
      )
    );

    setReplyMessage("");
    setIsReplyFormActive(false);
  };

  return (
    <div className="flex flex-row-reverse select-none min-h-screen dark:bg-zinc-900">
      <Sidebar />
      <div
        className="flex flex-row flex-1"
        dir="rtl"
      >
        <div className="h-100 flex-1 md:m-3">
          <Header />

          <div className=" md:mx-5 mt-10 bg-white dark:bg-zinc-800 shadow-lg rounded-2xl p-6 border border-gray-100 dark:border-zinc-700">
            {/* Header and search */}
            <div className=" flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h3 className="text-2xl font-bold dark:text-amber-50">
                لیست تیکت‌های شما ({filteredTickets.length})
              </h3>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                {/* Search */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="جستجو در تیکت‌ها..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full sm:w-64 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                             dark:bg-zinc-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-light"
                  />
                </div>

                {/* create New ticket button */}
                <button
                  type="button"
                  className="bg-purple-500 py-2 px-4 rounded-lg text-white cursor-pointer 
                           hover:bg-accent-light/80 transition-colors flex items-center gap-2 justify-center"
                  onClick={() => setIsFormActive(true)}
                >
                  <FaPlus className="text-sm" />
                  تیکت جدید
                </button>
              </div>
            </div>

            {/* Status filter buttons */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {[
                { value: "all", label: "همه" },
                { value: "open", label: "باز" },
                { value: "answered", label: "پاسخ داده شده" },
                { value: "closed", label: "بسته شده" },
              ].map((status) => (
                <button
                  key={status.value}
                  onClick={() => setStatusFilter(status.value as any)}
                  className={`cursor-pointer px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    statusFilter === status.value
                      ? "bg-purple-500 text-white"
                      : "bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-zinc-600"
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>

            {filteredTickets.length === 0 ? (
              <div className="text-center py-12">
                <FaEnvelope className="text-4xl text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-300 text-lg">
                  {searchTerm || statusFilter !== "all"
                    ? "تیکتی با این مشخصات یافت نشد."
                    : "هنوز هیچ تیکتی ارسال نکرده‌اید."}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filteredTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="bg-gray-100 dark:bg-zinc-700 border-1 border-[#C85CFF]
                              rounded-2xl p-5 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <FaEnvelope className="text-purple-500 text-lg" />
                          <h4 className="text-lg font-semibold text-[#b856ea] line-clamp-1">
                            {ticket.title}
                          </h4>
                        </div>

                        <div className="text-zinc-600 dark:text-gray-50 text-sm mb-2">
                          <span className="font-semibold text-zinc-600 dark:text-gray-50">
                            دپارتمان:
                          </span>{" "}
                          {ticket.department}
                        </div>

                        <p className="text-zinc-500 dark:text-gray-50 text-sm line-clamp-2">
                          {ticket.message}
                        </p>
                      </div>

                      <div className="flex flex-col sm:items-end gap-2">
                        <span
                          className={`w-max px-3 py-1 rounded-md text-xs font-semibold ${
                            ticket.status === "open"
                              ? "bg-green-100 text-green-700"
                              : ticket.status === "answered"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {ticket.status === "open"
                            ? "باز"
                            : ticket.status === "answered"
                            ? "پاسخ داده شده"
                            : "بسته شده"}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mt-4">
                      <div className="flex items-center gap-2 text-zinc-600 dark:text-gray-50 text-sm">
                        <FaClock />
                        <span>{ticket.date}</span>
                        <span className="text-zinc-400">•</span>
                        <span>{ticket.replies.length} پاسخ</span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setIsTicketDetailActive(true);
                            setActiveTicket(ticket.id);
                          }}
                          className="cursor-pointer bg-[#9810FA] text-gray-100 py-2 px-4 rounded-lg text-sm font-medium 
                                   hover:bg-[#8511d7] transition-colors"
                        >
                          مشاهده
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Ticket details modal */}
            {isTicketDetailActive && ticketData && (
              <div className="fixed inset-0 flex items-center justify-center z-50">
                <div
                  className="absolute inset-0 bg-[#242424a4] bg-opacity-50 backdrop-blur-sm"
                  onClick={() => setIsTicketDetailActive(false)}
                ></div>

                <div className="relative bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl w-11/12 max-w-2xl max-h-[90vh] overflow-hidden z-10">
                  <div className="p-6 border-b border-gray-200 dark:border-zinc-700">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                        {ticketData.title}
                      </h3>
                      <button
                        onClick={() => setIsTicketDetailActive(false)}
                        className="cursor-pointer text-gray-500 hover:text-red-500 transition-colors text-lg font-bold"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-semibold text-gray-600 dark:text-gray-400">
                          دپارتمان:
                        </span>
                        <span className="text-gray-800 dark:text-gray-200 mr-2">
                          {ticketData.department}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-600 dark:text-gray-400">
                          تاریخ:
                        </span>
                        <span className="text-gray-800 dark:text-gray-200 mr-2">
                          {ticketData.date}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-600 dark:text-gray-400">
                          وضعیت:
                        </span>
                        <span className="text-gray-800 dark:text-gray-200 mr-2">
                          {ticketData.status === "open"
                            ? "باز"
                            : ticketData.status === "answered"
                            ? "پاسخ داده شده"
                            : "بسته شده"}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-600 dark:text-gray-400">
                          تعداد پاسخ‌ها:
                        </span>
                        <span className="text-gray-800 dark:text-gray-200 mr-2">
                          {ticketData.replies.length}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 max-h-72 overflow-y-auto">
                    <div className="space-y-4">
                      {/* پیام اصلی */}
                      <div className="bg-gray-50 dark:bg-zinc-700 rounded-lg p-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-semibold text-gray-800 dark:text-white">
                            شما
                          </span>
                          <span className="text-sm text-gray-500">
                            {ticketData.date}
                          </span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">
                          {ticketData.message}
                        </p>
                      </div>

                      {/* Answers */}
                      {ticketData.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className={`rounded-lg p-4 ${
                            reply.isAdmin
                              ? "bg-blue-50 dark:bg-blue-900/20 border-r-4 border-blue-500"
                              : "bg-green-50 dark:bg-green-900/20 border-r-4 border-green-500"
                          }`}
                        >
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-semibold text-gray-800 dark:text-white">
                              {reply.isAdmin ? "پشتیبانی" : "شما"}
                            </span>
                            <span className="text-sm text-gray-500">
                              {reply.date}
                            </span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">
                            {reply.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 border-t border-gray-200 dark:border-zinc-700">
                    <div className="flex gap-2">
                      {ticketData.status !== "closed" && (
                        <>
                          <button
                            onClick={() => {
                              setIsTicketDetailActive(false);
                              setIsReplyFormActive(true);
                            }}
                            className="cursor-pointer flex-1 bg-green-500 text-white py-2 px-4 rounded-lg font-medium 
                                     hover:bg-green-600 transition-colors"
                          >
                            ارسال پاسخ
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => setIsTicketDetailActive(false)}
                        className="cursor-pointer flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg font-medium 
                                 hover:bg-gray-600 transition-colors"
                      >
                        بستن
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Answer to ticket modal */}
            {isReplyFormActive && ticketData && (
              <div className="fixed inset-0 flex items-center justify-center z-50">
                <div
                  className="absolute inset-0 bg-[#242424a4] bg-opacity-50 backdrop-blur-sm"
                  onClick={() => setIsReplyFormActive(false)}
                ></div>

                <div className="relative bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl w-11/12 max-w-md p-6 z-10">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
                    پاسخ به تیکت
                  </h3>

                  <textarea
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    placeholder="پاسخ خود را وارد کنید..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                             resize-none focus:outline-none focus:ring-2 focus:ring-accent-light
                             dark:bg-zinc-700 dark:text-white mb-4"
                  />

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleReply(ticketData.id)}
                      className="cursor-pointer flex-1 bg-green-500 text-white py-2 px-4 rounded-lg font-medium 
                               hover:bg-green-600 transition-colors"
                    >
                      ارسال پاسخ
                    </button>
                    <button
                      onClick={() => setIsReplyFormActive(false)}
                      className="cursor-pointer flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg font-medium 
                               hover:bg-gray-600 transition-colors"
                    >
                      انصراف
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Create new ticket modal */}
            {isTicketFormActive && (
              <div className="fixed inset-0 flex items-center justify-center z-50">
                <div
                  className="absolute inset-0 bg-[#242424a4] bg-opacity-50 backdrop-blur-sm"
                  onClick={() => setIsFormActive(false)}
                ></div>

                <form
                  onSubmit={handleSubmit}
                  className="relative bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl w-11/12 max-w-md p-6 z-10"
                >
                  <h2 className="text-2xl text-center font-bold dark:text-amber-50 mb-6">
                    ارسال تیکت جدید
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2">
                        عنوان تیکت
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="عنوان تیکت را وارد کنید..."
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                                 focus:ring-2 focus:ring-accent-light focus:outline-none 
                                 dark:bg-zinc-700 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2">
                        انتخاب بخش
                      </label>
                      <select
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                                 focus:ring-2 focus:ring-accent-light focus:outline-none 
                                 dark:bg-zinc-700 dark:text-white"
                      >
                        <option value="">یک بخش را انتخاب کنید</option>
                        <option value="پشتیبانی">پشتیبانی</option>
                        <option value="امور مالی">امور مالی</option>
                        <option value="فنی">فنی</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2">
                        متن تیکت
                      </label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="متن تیکت خود را بنویسید..."
                        rows={5}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                                 resize-none focus:ring-2 focus:ring-accent-light focus:outline-none 
                                 dark:bg-zinc-700 dark:text-white"
                      ></textarea>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-6">
                    <button
                      type="submit"
                      className="flex-1 bg-purple-500 hover:bg-purple-600 cursor-pointer text-white 
                               py-2 px-4 rounded-lg font-semibold transition-colors"
                    >
                      ارسال تیکت
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsFormActive(false)}
                      className="flex-1 bg-gray-500 hover:bg-gray-600 text-white 
                               py-2 px-4 rounded-lg font-semibold transition-colors cursor-pointer"
                    >
                      انصراف
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
