import { useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import VideoGuide from "../components/guide/VideoGuide";
import FAQ from "../components/guide/FAQ";

export default function Guide() {
  const [activeTab, setActiveTab] = useState("guide");

  return (
    <div className="flex flex-row-reverse select-none">
      <Sidebar />
      <div className="flex flex-row flex-1 dark:bg-zinc-900" dir="rtl">
        <div className="h-110 flex-1 md:m-3 ">
          <Header />
          <h2 className="text-2xl md:text-3xl font-bold p-5 md:mt-5 dark:text-amber-50 md:text-right">
            راهنما
          </h2>
          <div className="flex flex-col items-center justify-center mb-2">
            <div className="flex flex-row gap-10 text-gray-400 dark:text-gray-300">
              <button
                onClick={() => setActiveTab("guide")}
                className={`flex items-center gap-2 pb-2 border-b-2 transition-colors cursor-pointer ${
                  activeTab === "guide"
                    ? "border-[#C85CFF] text-[#9d46c9]"
                    : "border-transparent hover:text-[#9446bb]"
                }`}
              >
                آموزش ویدیویی
              </button>

              <button
                onClick={() => setActiveTab("faq")}
                className={`flex items-center gap-2 pb-2 border-b-2 transition-colors cursor-pointer ${
                  activeTab === "faq"
                    ? "border-[#C85CFF] text-[#9d46c9]"
                    : "border-transparent hover:text-[#9446bb]"
                }`}
              >
                سوالات متداول
              </button>
            </div>

            <div className="mt-3 px-2 md:overflow-y-auto md:h-135">
              <div>{activeTab === "guide" && <VideoGuide />}</div>
              <div>{activeTab === "faq" && <FAQ />}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
