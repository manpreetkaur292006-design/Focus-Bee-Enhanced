import { useCallback, useEffect, useState } from "react";
import { api } from "../api/client";
import HiveGrid from "../components/HiveGrid";
import TiltCard from "../components/TiltCard";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { formatDuration, todayStr } from "../utils/format";

export default function Dashboard() {
  const { user, updateUser } = useAuth();
  const toast = useToast();
  const [summary, setSummary] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [goalInput, setGoalInput] = useState("");

  const load = useCallback(async () => {
    try {
      const [s, list] = await Promise.all([
        api.get(`/api/stats/summary?day=${todayStr()}`),
        api.get("/api/sessions?limit=8"),
      ]);
      setSummary(s);
      setSessions(list);
    } catch (err) {
      toast(err.message, "error");
    }
  }, [toast]);

  useEffect(() => {
    load();
    window.addEventListener("fb:stats-updated", load);
    return () => window.removeEventListener("fb:stats-updated", load);
  }, [load]);

  const saveGoal = async (e) => {
    e.preventDefault();
    try {
      const data = await api.put("/api/auth/goal", { dailyGoalMinutes: Number(goalInput) });
      updateUser(data.user);
      setGoalInput("");
      toast("Daily goal updated", "success");
      load();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  const clearHistory = async () => {
    if (!window.confirm("Delete all your sessions? This also resets your bees and XP.")) return;
    try {
      await api.del("/api/sessions");
      toast("History cleared", "info");
      load();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  if (!summary) return <p className="page-loading">Loading your dashboard...</p>;

  const cards = [
    { icon: "⭐", label: "XP", value: summary.xp },
    { icon: "🏆", label: "Level", value: summary.level },
    { icon: "🔥", label: "Day streak", value: `${summary.streak} ${summary.streak === 1 ? "day" : "days"}` },
    { icon: "🐝", label: "Bees", value: summary.bees },
    { icon: "🏅", label: "Rank", value: summary.badge },
  ];

  const unlocked = summary.achievements.filter((a) => a.unlocked).length;

  return (
    <div className="page">
      <h1 className="page-title">Hi {user.name.split(" ")[0]}, here is your hive</h1>

      <div className="stat-grid">
        {cards.map((c) => (
          <TiltCard key={c.label} className="card stat-card" max={10}>
            <div className="stat-icon">{c.icon}</div>
            <div className="stat-label">{c.label}</div>
            <div className="stat-value">{c.value}</div>
          </TiltCard>
        ))}
      </div>

      <div className="grid-2">
        <section className="card">
          <h2 className="card-title">Your hive</h2>
          <HiveGrid bees={summary.bees} progress={summary.beeProgress} />
          <p className="muted">
            {Math.round(summary.beeProgress)}% towards your next bee. A broken session costs one bee.
          </p>
        </section>

        <section className="card">
          <h2 className="card-title">Daily goal</h2>
          <p>
            <strong>{formatDuration(summary.today.focusSeconds)}</strong> of {summary.goal.minutes} min today
          </p>
          <div className="progress" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${summary.goal.progress}%` }} />
          </div>
          {summary.goal.completed && <p className="goal-done">Goal reached. Great work today! 🎉</p>}

          <form className="inline-form" onSubmit={saveGoal}>
            <input
              className="input"
              type="number"
              min="5"
              max="720"
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              placeholder="New goal in minutes"
              aria-label="New daily goal in minutes"
            />
            <button className="btn btn-primary" type="submit" disabled={!goalInput}>
              Save goal
            </button>
          </form>

          <ul className="summary-list">
            <li><span>Focus today</span><strong>{formatDuration(summary.today.focusSeconds)}</strong></li>
            <li><span>Break today</span><strong>{formatDuration(summary.today.breakSeconds)}</strong></li>
            <li><span>Distractions today</span><strong>{summary.today.distractions}</strong></li>
            <li><span>Total sessions</span><strong>{summary.sessions}</strong></li>
          </ul>
        </section>
      </div>

      <div className="grid-2">
        <section className="card">
          <h2 className="card-title">Achievements ({unlocked}/{summary.achievements.length})</h2>
          <ul className="ach-list">
            {summary.achievements.map((a) => (
              <li key={a.key} className={a.unlocked ? "ach on" : "ach"}>
                <span className="ach-icon">{a.icon}</span>
                <div>
                  <strong>{a.label}</strong>
                  <p className="muted">{a.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <div className="card-head">
            <h2 className="card-title">Recent sessions</h2>
            <button className="btn btn-ghost btn-sm" onClick={clearHistory}>Clear history</button>
          </div>
          {sessions.length === 0 ? (
            <p className="empty">No sessions yet. Head to the Focus Zone and start your first one.</p>
          ) : (
            <ul className="history">
              {sessions.map((s) => (
                <li key={s._id}>
                  <div>
                    <strong>{s.day}</strong>
                    <p className="muted">{s.distractions} distraction{s.distractions === 1 ? "" : "s"} · score {s.score}</p>
                  </div>
                  <div className="history-right">
                    <strong>{formatDuration(s.focusSeconds)}</strong>
                    <span className={s.completed ? "pill pill-good" : "pill pill-bad"}>
                      {s.completed ? "Completed" : "Ended early"}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
