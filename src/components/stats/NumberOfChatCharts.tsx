import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  type ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

export default function NumberOfChatsCharts() {
  const [filter, setFilter] = useState<"week" | "month" | "year">("week");

  // داده‌های نمونه برای هر فیلتر
  const chartDataByFilter = {
    week: {
      labels: ["شنبه", "یک‌شنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنج‌شنبه", "جمعه"],
      data: [10, 25, 18, 30, 22, 27, 35],
    },
    month: {
      labels: [
        "۱ مهر", "۵ مهر", "۱۰ مهر", "۱۵ مهر", "۲۰ مهر", "۲۵ مهر", "۳۰ مهر",
      ],
      data: [100, 120, 90, 150, 130, 170, 190],
    },
    year: {
      labels: [
        "فروردین", "اردیبهشت", "خرداد", "تیر",
        "مرداد", "شهریور", "مهر", "آبان",
        "آذر", "دی", "بهمن", "اسفند",
      ],
      data: [300, 400, 350, 420, 500, 470, 520, 480, 450, 500, 490, 550],
    },
  };

  const selectedData = chartDataByFilter[filter];

  const data = {
    labels: selectedData.labels,
    datasets: [
      {
        label: "تعداد گفتگوها",
        data: selectedData.data,
        fill: true,
        borderColor: "#a855f7",
        backgroundColor: (ctx: any) => {
          const chart = ctx.chart;
          const { ctx: c, chartArea } = chart;
          if (!chartArea) return null;
          const gradient = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          gradient.addColorStop(0, "rgba(168, 85, 247, 0.3)");
          gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
          return gradient;
        },
        tension: 0.3,
        pointBackgroundColor: "#a855f7",
        pointBorderColor: "#fff",
        pointRadius: 3,
        pointHoverRadius: 5,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#a855f7",
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 8,
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: "#888" } },
      y: {
        grid: { color: "rgba(0,0,0,0.05)" },
        ticks: {
          color: "#666",
          callback: (tickValue: string | number) => `${tickValue}`,
        },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-2xl w-full h-72 sm:h-80 md:h-75 p-4 shadow-xl transition">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-lg sm:text-xl font-bold dark:text-amber-100">
          تعداد گفتگوها
        </h4>

        <div className="flex gap-2">
          {[
            { key: "week", label: "هفتگی" },
            { key: "month", label: "ماهانه" },
            { key: "year", label: "سالانه" },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key as "week" | "month" | "year")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                filter === key
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 dark:bg-zinc-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-zinc-600"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* نمودار */}
      <div className="h-[calc(100%-3rem)] w-full">
        <Line options={options} data={data} />
      </div>
    </div>
  );
}
