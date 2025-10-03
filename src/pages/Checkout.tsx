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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#C85CFF] to-[#4F39F6] p-6 select-none">
      <div className="bg-white shadow-2xl rounded-3xl w-full max-w-3xl p-10">
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
          پرداخت اشتراک
        </h1>

        {!subscription ? (
          <p className="text-center text-gray-600">
            هیچ پلنی انتخاب نشده ❌
          </p>
        ) : (
          <>
            <div dir="rtl" className="bg-gradient-to-r from-[#C85CFF] to-[#4F39F6] text-white p-6 rounded-2xl shadow-md mb-6">
              <h2 className="text-xl font-bold">پلن انتخابی شما: {subscription.name}</h2>
              <p className="mt-2">
                {subscription.price.toLocaleString()} تومان
              </p>
            </div>

            <div dir="rtl" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div dir="rtl" className="bg-gray-50 rounded-2xl p-6 shadow-md">
                <h3 className="font-bold text-gray-800 mb-3">جزئیات اشتراک</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>نام پلن: {subscription.name}</li>
                  <li>مدت زمان: ۳۰ روز</li>
                  <li>امکانات: پشتیبانی + امکانات ویژه</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6 shadow-md">
                <h3 className="font-bold text-gray-800 mb-3">کد تخفیف</h3>
                <input
                  type="text"
                  placeholder="کد تخفیف خود را وارد کنید"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  className="w-full border rounded-lg p-3 mt-2 focus:ring-2 focus:ring-[#C85CFF]"
                />
                <button
                  onClick={applyDiscount}
                  className="mt-4 w-full bg-[#C85CFF] hover:bg-[#4F39F6] text-white py-2 rounded-xl font-bold transition cursor-pointer"
                >
                  اعمال کد تخفیف
                </button>
              </div>
            </div>

            <div dir="rtl" className="bg-gray-50 rounded-2xl p-6 shadow-md mt-6">
              <h3 className="font-bold text-gray-800 mb-3">روش پرداخت</h3>
              <div className="flex gap-4">
                <button className="flex-1 px-4 py-3 border rounded-xl hover:bg-gray-100 font-medium cursor-pointer">
                  درگاه بانکی
                </button>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl shadow-md p-6 mt-6 text-center">
              <h3 className="font-bold text-gray-800 mb-2">مبلغ نهایی</h3>
              <p className="text-2xl font-extrabold text-[#4F39F6]">
                {finalPrice.toLocaleString()} تومان
              </p>
            </div>

            <button className="mt-8 w-full bg-gradient-to-r from-[#C85CFF] to-[#4F39F6] text-white py-4 rounded-2xl text-xl font-extrabold shadow-lg cursor-pointer">
              پرداخت و فعال‌سازی اشتراک 🚀
            </button>
          </>
        )}
      </div>
    </div>
  );
}
