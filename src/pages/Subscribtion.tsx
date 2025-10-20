import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { FaArrowLeft, FaArrowRight, FaCrown } from "react-icons/fa";
import { useState, useContext, useRef } from "react";
import { AddtoCheckoutContext } from "../context/AddtoCheckoutContext";
import { useNavigate } from "react-router-dom";
import { GoOrganization } from "react-icons/go";

export default function Subscribtion() {
  const { addSubscription } = useContext(AddtoCheckoutContext)!;
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "right" | "left") => {
    if (scrollRef.current) {
      const scrollAmount = 303;
      scrollRef.current.scrollBy({
        left: direction === "right" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  type Product = {
    id: number;
    name: string;
    price: number;
    color: string;
    bg: string;
    features: string[];
    description: string;
  };

  const products: Product[] = [
    {
      id: 1,
      name: "پلن پایه",
      price: 720000,
      color: "text-amber-700",
      bg: "bg-gray-100 dark:bg-zinc-800",
      features: [
        "سوالات متداول 30 عدد",
        "اتصال به دیتابیس محدود تر",
        "مانیتورینگ پیام ندارد",
      ],
      description:
        "این پلن برای افراد یا تیم‌های کوچک مناسب است و امکانات اولیه را در اختیار شما قرار می‌دهد.",
    },
    {
      id: 2,
      name: "پلن استارتاپی",
      price: 1280000,
      color: "text-gray-400",
      bg: "bg-gray-100 dark:bg-zinc-800",
      features: [
        "سوالات متداول 100 عدد",
        "اتصال به دیتا بیس محدود",
        "مانیتورینگ پیام دارد",
      ],
      description:
        "پلن استارتاپی برای تیم‌های در حال رشد طراحی شده و پشتیبانی ۲۴/۷ و فضای بیشتر را ارائه می‌دهد.",
    },
    {
      id: 3,
      name: "پلن حرفه‌ای",
      price: 2750000,
      color: "text-yellow-500",
      bg: "bg-gray-100 dark:bg-zinc-800",
      features: [
        "سوالات متداول 400 عدد",
        "اتصال به دیتابیس کامل",
        "ماینتورینگ پیام دارد",
      ],
      description:
        "پلن حرفه‌ای بهترین گزینه برای سازمان‌های بزرگ است و پشتیبانی VIP و امکانات نامحدود دارد.",
    },
    {
      id: 4,
      name: "پلن بیزنسی",
      price: 4890000,
      color: "text-purple-500",
      bg: "bg-gray-100 dark:bg-zinc-800",
      features: [
        "سوالات متداول 800 عدد",
        "اتصال به دیتابیس کامل",
        "مانیتورینگ پیام دارد",
      ],
      description:
        "پلن حرفه‌ای بهترین گزینه برای سازمان‌های بزرگ است و پشتیبانی VIP و امکانات نامحدود دارد.",
    },
  ];

  const [selectedPlan, setSelectedPlan] = useState<Product | null>(null);

  return (
    <div className="flex flex-col md:flex-row-reverse select-none dark:bg-zinc-900 min-h-screen">
      <Sidebar />

      <div className="flex flex-col flex-1 md:m-3" dir="rtl">
        <Header />

        <h2 className="text-2xl md:text-3xl font-bold p-5 md:mt-5 dark:text-amber-50 md:text-right">
          خرید اشتراک
        </h2>

        <div className="flex flex-col w-full md:w-300 px-3 md:mr-7">
          
          <div className="hidden md:flex justify-end items-center gap-3 mb-3">
            <button
              onClick={() => scroll("left")}
              className="p-2 bg-gray-200 dark:bg-zinc-700 rounded-full hover:bg-gray-300 dark:hover:bg-zinc-600 transition"
            >
              <FaArrowRight className="text-gray-700 dark:text-gray-200" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 bg-gray-200 dark:bg-zinc-700 rounded-full hover:bg-gray-300 dark:hover:bg-zinc-600 transition"
            >
              <FaArrowLeft className="text-gray-700 dark:text-gray-200" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex flex-col md:overflow-x-auto pb-3 pt-5 hide-scrollbar"
          >
            <div className="flex flex-col md:flex-row md:flex-nowrap gap-5 w-full ">
              {products.map((item) => (
                <div
                  key={item.id}
                  className={`w-full md:w-[280px] flex-shrink-0 relative shadow-lg rounded-3xl overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${item.bg}`}
                >
                  <div className="flex justify-center mt-8">
                    <FaCrown className={`text-5xl sm:text-6xl ${item.color}`} />
                  </div>

                  <div className="p-6 flex flex-col items-center text-center space-y-4">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight">
                      {item.name}
                    </h3>
                    <p className="text-indigo-600 dark:text-indigo-400 font-extrabold text-2xl sm:text-3xl">
                      {item.price.toLocaleString()} تومان
                    </p>
                  </div>

                  <ul className="px-6 sm:px-8 pb-6 space-y-3 text-sm sm:text-base text-gray-700 dark:text-gray-300">
                    {item.features.map((feature, index) => {
                      const isUnavailable =
                        item.name === "پلن پایه" &&
                        feature.includes("مانیتورینگ پیام") &&
                        feature.includes("ندارد");

                      return (
                        <li
                          key={index}
                          className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-700 pb-2 last:border-none"
                        >
                          <span
                            className={
                              isUnavailable ? "text-red-500" : "text-green-500"
                            }
                          >
                            {isUnavailable ? "✖" : "✔"}
                          </span>
                          {feature}
                        </li>
                      );
                    })}
                  </ul>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center p-6 border-t border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => {
                        addSubscription({ name: item.name, price: item.price });
                        navigate("/checkout");
                      }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 cursor-pointer text-sm sm:text-base"
                    >
                      خرید اشتراک
                    </button>
                    <button
                      onClick={() => setSelectedPlan(item)}
                      className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 py-2 px-4 rounded-lg font-medium transition-all duration-300 cursor-pointer text-sm sm:text-base"
                    >
                      جزئیات
                    </button>
                  </div>
                </div>
              ))}

              <div className="w-full md:w-[280px] flex-shrink-0 relative flex flex-col items-center justify-between shadow-xl rounded-3xl overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl bg-[#C85CFF] text-white h-[470px] md:h-[460px]">
                <div className="flex flex-col items-center justify-center mt-9 space-y-6 text-center px-4">
                  <GoOrganization className="text-5xl sm:text-6xl" />
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                    پلن سازمانی
                  </h3>
                </div>
                <div className="p-6 flex flex-col items-center text-center space-y-4">
                  <p className="text-sm opacity-90 leading-relaxed">
                    در صورت نیاز به فعال سازی این پلن با تیم پشتیبانی ما تماس
                    بگیرید.
                  </p>
                </div>
                <div className="flex justify-center p-6 border-t border-white/30 w-full">
                  <button className="bg-white text-indigo-600 hover:bg-gray-100 py-2 px-5 rounded-lg font-medium transition-all duration-300 cursor-pointer text-sm sm:text-base">
                    تماس با پشتیبانی
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {selectedPlan && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
            <div className="bg-gray-100 dark:bg-zinc-800 rounded-2xl shadow-2xl w-full max-w-[420px] p-6 sm:p-7 transform transition-all scale-95 opacity-0 animate-fadeIn">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 text-center sm:text-right">
                {selectedPlan.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-5 leading-relaxed text-sm sm:text-base text-center sm:text-right">
                {selectedPlan.description}
              </p>
              <ul className="space-y-3 text-sm sm:text-base text-gray-700 dark:text-gray-300 mb-6">
                {selectedPlan.features.map((feature, index) => {
                  const isUnavailable =
                    selectedPlan.name === "پلن پایه" &&
                    feature.includes("مانیتورینگ پیام") &&
                    feature.includes("ندارد");

                  return (
                    <li key={index} className="flex items-center gap-2">
                      <span
                        className={
                          isUnavailable ? "text-red-500" : "text-green-500"
                        }
                      >
                        {isUnavailable ? "✖" : "✔"}
                      </span>
                      {feature}
                    </li>
                  );
                })}
              </ul>
              <div className="flex flex-col sm:flex-row justify-end gap-3">
                <button
                  onClick={() => setSelectedPlan(null)}
                  className="text-red-600 py-2 px-4 rounded-lg font-medium transition-all duration-300 cursor-pointer text-sm sm:text-base"
                >
                  بستن
                </button>
                <button
                  onClick={() => {
                    if (selectedPlan) {
                      addSubscription({
                        name: selectedPlan.name,
                        price: selectedPlan.price,
                      });
                      navigate("/checkout");
                    }
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 cursor-pointer text-sm sm:text-base"
                >
                  خرید همین پلن
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
