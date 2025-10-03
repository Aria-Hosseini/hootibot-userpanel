import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { FaCrown } from "react-icons/fa";
import { useState } from "react";
import { useContext } from "react";
import { AddtoCheckoutContext } from "../context/AddtoCheckoutContext"; 
import { useNavigate } from "react-router-dom";
import { GoOrganization } from "react-icons/go";

export default function Subscribtion() {

  const { addSubscription } = useContext(AddtoCheckoutContext)!;
  const navigate = useNavigate();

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
      price: 120000,
      color: "text-amber-700",
      bg: "bg-gray-100 dark:bg-zinc-800",
      features: ["۱ کاربر", "پشتیبانی ایمیلی", "امکانات دیگر"],
      description:
        "این پلن برای افراد یا تیم‌های کوچک مناسب است و امکانات اولیه را در اختیار شما قرار می‌دهد.",
    },
    {
      id: 2,
      name: "پلن استارتاپی",
      price: 250000,
      color: "text-gray-400",
      bg: "bg-gray-100 dark:bg-zinc-800",
      features: ["۵ کاربر", "پشتیبانی ۲۴/۷", "امکانات دیگر"],
      description:
        "پلن استارتاپی برای تیم‌های در حال رشد طراحی شده و پشتیبانی ۲۴/۷ و فضای بیشتر را ارائه می‌دهد.",
    },
    {
      id: 3,
      name: "پلن حرفه‌ای",
      price: 450000,
      color: "text-yellow-500",
      bg: "bg-gray-100 dark:bg-zinc-800",
      features: ["نامحدود کاربر", "پشتیبانی VIP", "فضای ذخیره‌سازی نامحدود"],
      description:
        "پلن حرفه‌ای بهترین گزینه برای سازمان‌های بزرگ است و پشتیبانی VIP و امکانات نامحدود دارد.",
    },
  ];

  const [selectedPlan, setSelectedPlan] = useState<Product | null>(null);

  return (
    <div className="flex flex-row-reverse select-none">
      <Sidebar />
      <div className="flex flex-row flex-1 dark:bg-zinc-900" dir="rtl">
        <div className="h-100 flex-1 m-3">
          <Header />
          <h2 className="text-3xl font-bold p-5 mt-5 dark:text-amber-50">خرید اشتراک</h2>
          <div className="flex items-start justify-center w-full">
            {products.map((item) => (
              <div
                key={item.id}
                className={`w-[260px] relative shadow-xl rounded-3xl m-5 overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${item.bg}`}
              >
                <div className="flex justify-center mt-8">
                  <FaCrown className={`text-6xl ${item.color}`} />
                </div>

                <div className="p-6 flex flex-col items-center text-center space-y-4">
                  <h3 className="text-2xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight">
                    {item.name}
                  </h3>
                  <p className="text-indigo-600 dark:text-indigo-400 font-extrabold text-3xl">
                    {item.price.toLocaleString()} تومان
                  </p>
                </div>

                <ul className="px-8 pb-6 space-y-3 text-base text-gray-700 dark:text-gray-300">
                  {item.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-700 pb-2 last:border-none"
                    >
                      <span className="text-green-500">✔</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-4 justify-center p-6 border-t border-gray-200 dark:border-gray-700">
                  <button onClick={() => { addSubscription({ name: item.name, price: item.price });
                          navigate("/checkout");}}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white py-1 px-3 rounded-lg font-medium transition-all duration-300 cursor-pointer">
                    خرید اشتراک
                  </button>
                  <button
                    onClick={() => setSelectedPlan(item)}
                    className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 py-2 px-5 rounded-lg font-medium transition-all duration-300 cursor-pointer"
                  >
                    جزئیات
                  </button>
                </div>
              </div>
            ))}

            <div className="relative flex flex-col items-center justify-between shadow-xl rounded-3xl m-5 overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl bg-[#C85CFF] text-white w-[260px] h-115">
              <div className="flex flex-col items-center justify-center mt-9 space-y-6">
                <GoOrganization  className="text-6xl" />
                <h3 className="text-2xl font-extrabold tracking-tight">
                  پلن سازمانی
                </h3>
              </div>
              <div className="p-6 flex flex-col items-center text-center space-y-4">

                <p className="text-sm opacity-90 leading-relaxed">
                  در صورت نیاز به فعال سازی این پلن
                  با تیم پشتیبانی ما تماس بگیرید.
                </p>
              </div>
              <div className="flex justify-center p-6 border-t border-white/30 w-full">
                <button className="bg-white text-indigo-600 hover:bg-gray-100 py-2 px-5 rounded-lg font-medium transition-all duration-300 cursor-pointer">
                  تماس با پشتیبانی
                </button>
              </div>
            </div>

          </div>

          {selectedPlan && (
            <div className="fixed inset-0 bg-[#000000aa] flex items-center justify-center z-50 backdrop-blur-sm">
              <div className="bg-gray-100 dark:bg-zinc-800 rounded-2xl shadow-2xl w-[420px] p-7 transform transition-all scale-95 opacity-0 animate-fadeIn">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                  {selectedPlan.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">
                  {selectedPlan.description}
                </p>
                <ul className="space-y-3 text-base text-gray-700 dark:text-gray-300 mb-6">
                  {selectedPlan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-green-500">✔</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setSelectedPlan(null)}
                    className="text-red-600 py-2 px-4 rounded-lg font-medium transition-all duration-300 cursor-pointer"
                  >
                    بستن
                  </button>
                  <button onClick={() => {
                   if (selectedPlan) {
                   addSubscription({ name: selectedPlan.name, price: selectedPlan.price });
                   navigate("/checkout");}}}
                   className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 cursor-pointer">
                    خرید همین پلن
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
