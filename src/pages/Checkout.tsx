import { useContext, useState } from "react";
import { AddtoCheckoutContext } from "../context/AddtoCheckoutContext";

export default function Checkout() {
  const { subscriptions } = useContext(AddtoCheckoutContext)!;
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);

  const subscription = subscriptions[0];

  const applyDiscount = () => {
    if (discountCode.trim().toLowerCase() === "off50") {
      setDiscountApplied(true);
    } else {
      setDiscountApplied(false);
      alert("کد تخفیف معتبر نیست ❌");
    }
  };

  const finalPrice = subscription
    ? discountApplied
      ? subscription.price / 2
      : subscription.price
    : 0;

  return (
    <div className="bg-gray-900 dark:bg-gray-950 text-gray-200 min-h-screen flex justify-center items-center relative overflow-hidden select-none p-6 ">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#6b728040_1px,transparent_1px),linear-gradient(to_bottom,#6b728040_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-3xl rounded-full -top-40 -left-40 animate-pulse"></div>
      <div className="absolute w-[400px] h-[400px] bg-pink-600/20 blur-3xl rounded-full -bottom-40 -right-40 animate-pulse"></div>

      <div className="relative z-10 backdrop-blur-xl border border-white/30 shadow-[0_0_60px_rgba(200,92,255,0.3)] rounded-3xl w-full max-w-3xl p-10 transition-all duration-500 hover:shadow-[0_0_90px_rgba(200,92,255,0.5)] glass-card">
        <h1 className="text-4xl font-extrabold text-center text-white drop-shadow-md mb-8">
          پرداخت اشتراک
        </h1>

        {!subscription ? (
          <p className="text-center text-gray-200 text-lg">
            هیچ پلنی انتخاب نشده ❌
          </p>
        ) : (
          <>
            <div
              dir="rtl"
              className="bg-[#4F39F6] text-white p-6 rounded-2xl shadow-lg mb-6 relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_30%,white,transparent)]"></div>
              <h2 className="text-2xl font-bold z-10 relative">
                پلن انتخابی شما: {subscription.name}
              </h2>
              <p className="mt-2 text-lg z-10 relative">
                {subscription.price.toLocaleString()} تومان
              </p>
            </div>

            <div
              dir="rtl"
              className="grid grid-cols-1 md:grid-cols-2 gap-6 transition-all"
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-md border border-white/20 transition">
                <h3 className="font-bold text-white mb-3 text-lg">
                  جزئیات اشتراک
                </h3>
                <ul className="space-y-2 text-gray-200">
                  <li>نام پلن: {subscription.name}</li>
                  <li>مدت زمان: ۳۰ روز</li>
                  <li>امکانات: پشتیبانی + امکانات ویژه</li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-md border border-white/20 transition">
                <h3 className="font-bold text-white mb-3 text-lg">کد تخفیف</h3>
                <input
                  type="text"
                  placeholder="کد تخفیف خود را وارد کنید"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  className="w-full border border-white/30 bg-white/10 text-white placeholder-gray-300 rounded-lg p-3 mt-2 focus:ring-1 focus:outline-none"
                />
                <button
                  onClick={applyDiscount}
                  className="mt-4 w-full bg-[#4F39F6] cursor-pointer hover:opacity-90 text-white py-2 rounded-xl font-bold transition-all duration-300 "
                >
                  اعمال کد تخفیف
                </button>
              </div>
            </div>

            <div
              dir="rtl"
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-md mt-6 border border-white/20 transition"
            >
              <h3 className="font-bold text-white mb-3 text-lg">روش پرداخت</h3>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
                <button className="flex flex-row items-center justify-between sm:flex-1 px-5 py-3 border border-white/30 text-white rounded-xl bg-white/5 hover:bg-white/20 font-medium cursor-pointer transition">
                  <span>درگاه زرینپال</span>
                  <img
                    src="./imgs/ZarinPal.png"
                    alt="zarinpal"
                    className="w-8 h-10 ml-2"
                  />
                </button>

                <button className="flex-1 px-4 py-3 border border-white/30 text-white rounded-xl bg-white/5 hover:bg-white/20 font-medium cursor-pointer transition">
                  ارز دیجیتال
                </button>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-md p-6 mt-6 text-center border border-white/20 transition">
              <h3 className="font-bold text-white mb-2 text-lg">مبلغ نهایی</h3>
              <p className="text-3xl font-extrabold text-[#FFD700] drop-shadow-[0_0_10px_#FFD700]">
                {finalPrice.toLocaleString()} تومان
              </p>
            </div>

            <button className="mt-8 w-full cursor-pointer bg-[#4F39F6] text-white py-4 rounded-2xl text-xl font-extrabold shadow-[0_0_30px_rgba(200,92,255,0.6)] hover:shadow-[0_0_60px_rgba(200,92,255,0.9)] transition-all duration-500">
              پرداخت و فعال‌سازی اشتراک
            </button>
          </>
        )}
      </div>
    </div>
  );
}
