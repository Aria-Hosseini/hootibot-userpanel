import Charts from "../components/dashboard/Charts";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { RiHistoryLine } from "react-icons/ri";
import { AiOutlineGlobal } from "react-icons/ai";
import { FaRegPaperPlane , FaInstagram  } from "react-icons/fa";

export default function Dashboard() {
  return (
<div className="flex flex-row-reverse select-none dark:bg-zinc-900">
  <Sidebar />

  <div className="flex flex-col-reverse lg:flex-row flex-1" dir="rtl">

    <div className="flex-1 md:m-3 dark:bg-zinc-900 order-2 lg:order-1">

      <Header />
      <h2 className="text-2xl md:text-3xl font-bold p-5 md:mt-5 dark:text-amber-50 md:text-right">پنل مدیریت</h2>

    <div className="flex md:flex items-end justify-center lg:hidden md:h-170  bg-white dark:bg-zinc-900 order-1 lg:order-2">

      <div dir="rtl" className="w-full p-2 sm:w-72 md:w-64 lg:w-72 ml-0 md:ml-10 space-y-5 mb-6 dark:bg-zinc-900">

        <div className="flex flex-row-reverse bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:bg-zinc-800">

          <div className="flex items-center justify-center bg-[#ffdad1] w-14 h-14 rounded-[20px] ">
            <RiHistoryLine size={28} className="text-[#E76F51]" />
          </div>
          <div dir="rtl" className="w-full">
            <p className="text-gray-800 text-sm font-bold dark:text-amber-50">زمان باقی مانده از اشتراک شما</p>
            <h3 className="text-2xl font-bold text-[#252525] dark:text-amber-50">۱۰ روز</h3>
          </div>

        </div>

        <div className="flex flex-row-reverse bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:bg-zinc-800">

          <div className="flex items-center justify-center bg-[#ebcff9] w-14 h-14 rounded-[20px] ">
            <AiOutlineGlobal size={28} className="text-[#5A189A]" />
          </div>
          <div dir="rtl" className="w-full">
            <p className="text-gray-800 text-sm font-bold dark:text-amber-50">وضعیت اتصال به وبسایت</p>
            <h3 className="text-2xl font-bold text-[#252525] dark:text-amber-50">متصل</h3>
          </div>

        </div>

        <div className="flex flex-row-reverse bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:bg-zinc-800">
          
          <div className="flex items-center justify-center bg-[#fff0e3] w-14 h-14 rounded-[20px] ">
            <FaRegPaperPlane size={28} className="text-[#F4A261]" />
          </div>
          <div dir="rtl" className="w-full">
            <p className="text-gray-800 text-sm font-bold dark:text-amber-50">وضعیت اتصال به تلگرام</p>
            <h3 className="text-2xl font-bold text-[#252525] dark:text-amber-50">متصل</h3>
          </div>

        </div>

        <div className="flex flex-row-reverse bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:bg-zinc-800">

          <div className="flex items-center justify-center bg-[#d4fffa] w-14 h-14 rounded-[20px] ">
            <FaInstagram size={28} className="text-[#2A9D8F]" />
          </div>
          <div dir="rtl" className="w-full">
            <p className="text-gray-800 text-sm font-bold dark:text-amber-50">وضعیت اتصال به اینستاگرام</p>
            <h3 className="text-2xl font-bold text-[#252525] dark:text-amber-50">متصل</h3>
          </div>

        </div>

      </div>

    </div>
    
      <div className="flex items-start">

        <div className="grid  grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-4xl px-2 sm:px-0">
          <div className="p-1 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white dark:bg-zinc-800">
            <Charts />
          </div>
          <div className="p-1 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white dark:bg-zinc-800">
            <Charts />
          </div>
          <div className="p-1 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white dark:bg-zinc-800">
            <Charts />
          </div>
          <div className="p-1 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white dark:bg-zinc-800">
            <Charts />
          </div>
        </div>

      </div>

    </div>

    <div className="hidden md:flex items-end justify-center lg:h-170 bg-white dark:bg-zinc-900 order-1 lg:order-2">

      <div className="w-full sm:w-72 md:w-64 lg:w-72 ml-0 md:ml-10 space-y-5 mb-6 dark:bg-zinc-900">

        <div className="flex flex-row-reverse bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:bg-zinc-800">

          <div className="flex items-center justify-center bg-[#ffdad1] w-14 h-14 rounded-[20px] ">
            <RiHistoryLine size={28} className="text-[#E76F51]" />
          </div>
          <div dir="rtl" className="ml-10">
            <p className="text-gray-800 text-sm font-bold dark:text-amber-50">زمان باقی مانده از اشتراک شما</p>
            <h3 className="text-2xl font-bold text-[#252525] dark:text-amber-50">۱۰ روز</h3>
          </div>

        </div>

        <div className="flex flex-row-reverse bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:bg-zinc-800">

          <div className="flex items-center justify-center bg-[#ebcff9] w-14 h-14 rounded-[20px] ">
            <AiOutlineGlobal size={28} className="text-[#5A189A]" />
          </div>
          <div dir="rtl" className="ml-12">
            <p className="text-gray-800 text-sm font-bold dark:text-amber-50">وضعیت اتصال به وبسایت</p>
            <h3 className="text-2xl font-bold text-[#252525] dark:text-amber-50">متصل</h3>
          </div>

        </div>

        <div className="flex flex-row-reverse bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:bg-zinc-800">
          
          <div className="flex items-center justify-center bg-[#fff0e3] w-14 h-14 rounded-[20px] ">
            <FaRegPaperPlane size={28} className="text-[#F4A261]" />
          </div>
          <div dir="rtl" className="ml-15">
            <p className="text-gray-800 text-sm font-bold dark:text-amber-50">وضعیت اتصال به تلگرام</p>
            <h3 className="text-2xl font-bold text-[#252525] dark:text-amber-50">متصل</h3>
          </div>

        </div>

        <div className="flex flex-row-reverse bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:bg-zinc-800">

          <div className="flex items-center justify-center bg-[#d4fffa] w-14 h-14 rounded-[20px] ">
            <FaInstagram size={28} className="text-[#2A9D8F]" />
          </div>
          <div dir="rtl" className="ml-10">
            <p className="text-gray-800 text-sm font-bold dark:text-amber-50">وضعیت اتصال به اینستاگرام</p>
            <h3 className="text-2xl font-bold text-[#252525] dark:text-amber-50">متصل</h3>
          </div>

        </div>

      </div>

    </div>

  </div>
</div>

  );
}
