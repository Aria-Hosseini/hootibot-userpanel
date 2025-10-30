import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "چت بات چگونه به کسب و کار من کمک می‌کند؟",
      answer:
        "چت بات هوشمند ما به صورت ۲۴ ساعته به سوالات مشتریان شما پاسخ می‌دهد، اطلاعات محصولات را ارائه می‌کند و فرآیند خرید را تسهیل می‌کند. این باعث افزایش رضایت مشتری و کاهش حجم کار شما می‌شود.",
    },
    {
      question: "هوتی بات دقیقا چیست؟",
      answer:
        "هوتی‌بات یک چت‌بات هوش مصنوعی برای کسب‌وکارهاست که به‌صورت خودکار به سوالات مشتریان پاسخ می‌دهد، آن‌ها را راهنمایی می‌کند و تجربه‌ی خرید یا پشتیبانی را ساده‌تر می‌سازد.",
    },
    {
      question: "هوتی‌بات به چه پلتفرم‌هایی متصل می‌شود؟",
      answer:
        "در حال حاضر هوتی‌بات به تلگرام و وب‌سایت شما متصل می‌شود و به‌زودی امکان اتصال به واتساپ و دایرکت اینستاگرام نیز فراهم خواهد شد.",
    },
    {
      question: "آیا می‌توانم هوتی‌بات را به دیتابیس خودم متصل کنم؟",
      answer:
        "بله، هوتی‌بات قابلیت اتصال مستقیم به دیتابیس شما را دارد تا بتواند اطلاعات دقیق محصولات، سفارش‌ها یا خدمات شما را در گفتگوها استفاده کند.",
    },
    {
      question: "آیا اطلاعات من محفوظ است؟",
      answer:
        "بله، تمامی داده‌های شما با پروتکل‌های امنیتی رمزگذاری شده و ما هرگز اطلاعات شخصی شما را به اشخاص ثالث نمی‌فروشیم یا منتقل نمی‌کنیم.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col items-center justify-center px-4 md:px-10 mt-3">

      <div className="w-full max-w-2xl space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-gray-100 dark:bg-zinc-800 rounded-2xl shadow-md overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center text-right p-5 focus:outline-none cursor-pointer"
            >
              <span className="font-medium text-gray-800 dark:text-gray-200">
                {faq.question}
              </span>
              <FiChevronDown
                size={22}
                className={`transition-transform duration-300 dark:text-amber-50 ${
                  openIndex === index ? "rotate-180 text-purple-500 dark:text-purple-500" : ""
                }`}
              />
            </button>

            <div
              className={`transition-all duration-300 overflow-hidden ${
                openIndex === index ? "max-h-40 p-5 pt-0" : "max-h-0 p-0"
              }`}
            >
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-7">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
