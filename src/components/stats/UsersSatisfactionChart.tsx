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

export default function UsersSatisfactionChart() {
  const labels = ["ضعیف", "متوسط", "خوب", "عالی"];

  const data = {
    labels,
    datasets: [
      {
        label: "تعداد کاربران",
        data: [150, 300, 450, 600], 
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
          label: (tooltipItem: any) => `${tooltipItem.raw} کاربر`,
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
          stepSize: 100, // تقسیم بندی محور Y هر 100
          callback: (tickValue: string | number) => `${tickValue}`,
        },
        max: 1000, 
      },
    },
  };

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-2xl w-full h-56 sm:h-64 md:h-72 p-4 shadow-xl transition">
      <h4 className="text-xl font-bold mb-4 text-right dark:text-amber-100">
        میزان رضایت کاربران
      </h4>
      <div className="h-[calc(100%-3rem)] w-full">
        <Bar options={options} data={data} />
      </div>
    </div>
  );
}
