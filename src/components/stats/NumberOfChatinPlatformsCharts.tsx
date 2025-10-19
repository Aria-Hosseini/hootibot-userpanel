import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function NumberOfChatinPlatformsCharts() {
  // نام پلتفرم‌ها روی محور X
  const labels = ["وبسایت", "تلگرام", "اینستاگرام"];

  // داده‌های نمونه برای هر پلتفرم
  const data = {
    labels,
    datasets: [
      {
        label: "تعداد پیام‌ها",
        data: [350, 500, 420], // ← این مقادیر رو می‌تونی از دیتای واقعی بگیری
        backgroundColor: "#A855F7",
        borderRadius: 12, // گوشه‌های نرم و زیبا
        barThickness: 40, // ضخامت میله‌ها
        hoverBackgroundColor: "#9333EA", // رنگ موقع هاور
      },
    ],
  };

  // تنظیمات چارت
  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#A855F7",
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 8,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: "#666",
          font: { family: "Vazir, sans-serif" },
        },
      },
      y: {
        grid: { color: "rgba(0,0,0,0.05)" },
        ticks: {
          stepSize: 100,
          color: "#666",
          callback: (tickValue: string | number) => `${tickValue}`,
        },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-2xl w-full h-56 sm:h-64 md:h-75 p-4 shadow-xl transition">
      <h4 className="text-xl font-bold mb-4 text-right dark:text-amber-100">
        تعداد گفتگوها در پلتفرم‌ها
      </h4>
      <div className="h-[calc(100%-3rem)] w-full">
        <Bar options={options} data={data} />
      </div>
    </div>
  );
}
