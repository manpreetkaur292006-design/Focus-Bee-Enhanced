import { useCallback, useEffect, useState } from "react";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import { api } from "../api/client";
import Heatmap from "../components/Heatmap";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../context/ToastContext";
import { labelFor, todayStr } from "../utils/format";

ChartJS.register(ArcElement, BarElement, CategoryScale, Legend, LinearScale, LineElement, PointElement, Tooltip);

const HONEY = "#F5B301";
const BROWN = "#6B4A12";
const RUST = "#E4572E";
const RANGES = [
  { key: "week", label: "Week" },
  { key: "month", label: "Month" },
  { key: "year", label: "Year" },
];

export default function Stats() {
  const { theme } = useTheme();
  const toast = useToast();
  const [range, setRange] = useState("week");
  const [rows, setRows] = useState([]);
  const [summary, setSummary] = useState(null);
  const [heat, setHeat] = useState([]);

  const load = useCallback(async () => {
    const day = todayStr();
    try {
      const [series, sum, heatmap] = await Promise.all([
        api.get(`/api/stats/series?range=${range}&day=${day}`),
        api.get(`/api/stats/summary?day=${day}`),
        api.get(`/api/stats/heatmap?day=${day}`),
      ]);
      setRows(series.rows);
      setSummary(sum);
      setHeat(heatmap);
    } catch (err) {
      toast(err.message, "error");
    }
  }, [range, toast]);

  useEffect(() => {
    load();
    window.addEventListener("fb:stats-updated", load);
    return () => window.removeEventListener("fb:stats-updated", load);
  }, [load]);

  if (!summary) return <p className="page-loading">Loading your stats...</p>;

  const text = theme === "dark" ? "#f6ecd4" : "#3b2f1c";
  const grid = theme === "dark" ? "rgba(246,236,212,0.12)" : "rgba(59,47,28,0.1)";
  const labels = rows.map((r) => labelFor(range, r.label));

  const axes = {
    x: { ticks: { color: text, maxRotation: 0, autoSkip: true }, grid: { display: false } },
    y: { beginAtZero: true, ticks: { color: text }, grid: { color: grid } },
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: text } } },
    scales: axes,
  };
  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "bottom", labels: { color: text } } },
  };

  const totalFocus = rows.reduce((sum, r) => sum + r.focusMinutes, 0);
  const totalBreak = rows.reduce((sum, r) => sum + r.breakMinutes, 0);
  const hasData = totalFocus + totalBreak > 0;
  const { tasks } = summary;

  return (
    <div className="page">
      <div className="card-head">
        <h1 className="page-title">Your stats</h1>
        <div className="tabs" role="tablist" aria-label="Time range">
          {RANGES.map((r) => (
            <button
              key={r.key}
              role="tab"
              aria-selected={range === r.key}
              className={range === r.key ? "tab active" : "tab"}
              onClick={() => setRange(r.key)}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-2">
        <section className="card">
          <h2 className="card-title">Focus and break time (minutes)</h2>
          {!hasData ? (
            <p className="empty">No sessions in this period. Finish a focus session to see it here.</p>
          ) : (
            <div className="chart-box">
              <Bar
                options={options}
                data={{
                  labels,
                  datasets: [
                    { label: "Focus", data: rows.map((r) => r.focusMinutes), backgroundColor: HONEY, borderRadius: 6 },
                    { label: "Break", data: rows.map((r) => r.breakMinutes), backgroundColor: BROWN, borderRadius: 6 },
                  ],
                }}
              />
            </div>
          )}
        </section>

        <section className="card">
          <h2 className="card-title">Distractions</h2>
          {!hasData ? (
            <p className="empty">Nothing to show yet.</p>
          ) : (
            <div className="chart-box">
              <Line
                options={options}
                data={{
                  labels,
                  datasets: [
                    {
                      label: "Distractions",
                      data: rows.map((r) => r.distractions),
                      borderColor: RUST,
                      backgroundColor: RUST,
                      tension: 0.3,
                    },
                  ],
                }}
              />
            </div>
          )}
        </section>
      </div>

      <div className="grid-2">
        <section className="card">
          <h2 className="card-title">Tasks</h2>
          {tasks.total === 0 ? (
            <p className="empty">Add tasks in the Focus Zone to see completed and remaining work.</p>
          ) : (
            <>
              <div className="chart-box chart-small">
                <Doughnut
                  options={pieOptions}
                  data={{
                    labels: ["Completed", "Remaining"],
                    datasets: [{ data: [tasks.completed, tasks.remaining], backgroundColor: [HONEY, BROWN], borderWidth: 0 }],
                  }}
                />
              </div>
              <p className="muted center">
                {tasks.total} set, {tasks.completed} completed, {tasks.remaining} remaining
              </p>
            </>
          )}
        </section>

        <section className="card">
          <h2 className="card-title">Focus versus break</h2>
          {!hasData ? (
            <p className="empty">Nothing to show yet.</p>
          ) : (
            <div className="chart-box chart-small">
              <Doughnut
                options={pieOptions}
                data={{
                  labels: ["Focus", "Break"],
                  datasets: [{ data: [totalFocus, totalBreak], backgroundColor: [HONEY, BROWN], borderWidth: 0 }],
                }}
              />
            </div>
          )}
        </section>
      </div>

      <section className="card">
        <h2 className="card-title">Focus heatmap (last 12 weeks)</h2>
        <Heatmap data={heat} />
      </section>
    </div>
  );
}
