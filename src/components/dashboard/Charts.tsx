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

export default function Charts() {
  const labels = [
    "5k", "10k", "15k", "20k", "25k", "30k",
    "35k", "40k", "45k", "50k", "55k", "60k",
  ];

  const data = {
    labels,
    datasets: [
      {
        label: "آمار فروش",
        data: [20, 40, 80, 60, 50, 70, 40, 60, 55, 70, 65, 75],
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
      x: { grid: { display: false } },
      y: {
        grid: { color: "rgba(0,0,0,0.05)" },
        ticks: { callback: (tickValue: string | number) => `${tickValue}%` },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-2xl w-full h-56 sm:h-64 md:h-72">
      <h2 className="text-xl font-bold mb-2 text-right pr-3 dark:text-amber-100">
        آمار فروش
      </h2>
      <div className="h-[calc(100%-3rem)] w-full"> 
        <Line options={options} data={data} />
      </div>
    </div>
  );
}
