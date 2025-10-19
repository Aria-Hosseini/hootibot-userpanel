import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import NumberOfChatsCharts from "../components/stats/NumberOfChatCharts";
import NumberOfChatinPlatformsCharts from "../components/stats/NumberOfChatinPlatformsCharts";
import UsersSatisfactionChart from "../components/stats/UsersSatisfactionChart";
import TypesofChatsChart from "../components/stats/TypesofChatsChart";

export default function Stats() {
  return (
    <div className="flex flex-row-reverse select-none">
      <Sidebar />
      <div className="flex flex-row flex-1 dark:bg-zinc-900" dir="rtl">
        <div className="h-110 flex-1 md:m-3 ">
          <Header />
          <h2 className="text-2xl md:text-3xl font-bold p-5 md:mt-1 dark:text-amber-50 md:text-right">
            آمار
          </h2>
          <div className="flex items-center justify-center">
            <div className="grid  grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-4xl px-2 sm:px-0">
              <div className="p-1 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white dark:bg-zinc-800">
                <NumberOfChatsCharts />
              </div>
              <div className="p-1 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white dark:bg-zinc-800">
                <NumberOfChatinPlatformsCharts />
              </div>
              <div className="p-1 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white dark:bg-zinc-800">
                <UsersSatisfactionChart />
              </div>
              <div className="p-1 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white dark:bg-zinc-800">
                <TypesofChatsChart />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
