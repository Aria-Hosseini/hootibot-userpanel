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

export default function TypesofChatsChart() {
  // محور X: دسته‌بندی موضوعات گفتگو
  const labels = ["سوالات متداول", "مشاوره خرید", "مشاوره فنی", "پشتیبانی"];

  // داده‌های نمونه: درصد گفتگوها
  const data = {
    labels,
    datasets: [
      {
        label: "درصد گفتگوها",
        data: [35, 25, 20, 20], // مقادیر نمونه، قابل جایگزینی با داده واقعی
        backgroundColor: "#A855F7",
        borderRadius: 12,
        barThickness: 40,
        hoverBackgroundColor: "#9333EA",
      },
    ],
  };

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
        callbacks: {
          label: (tooltipItem: any) => `${tooltipItem.raw}%`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#666", font: { family: "Vazir, sans-serif" } },
      },
      y: {
        grid: { color: "rgba(0,0,0,0.05)" },
        ticks: {
          color: "#666",
          stepSize: 10, // تقسیم‌بندی درصدها
          callback: (tickValue: string | number) => `${tickValue}%`,
          max: 100,
        },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-2xl w-full h-56 sm:h-64 md:h-72 p-4 shadow-xl transition">
      <h4 className="text-xl font-bold mb-4 text-right dark:text-amber-100">
        دسته‌بندی موضوعات گفتگو
      </h4>
      <div className="h-[calc(100%-3rem)] w-full">
        <Bar options={options} data={data} />
      </div>
    </div>
  );
}
