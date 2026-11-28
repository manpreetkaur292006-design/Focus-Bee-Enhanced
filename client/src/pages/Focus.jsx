import { useCallback, useState } from "react";
import { api } from "../api/client";
import TimerRing from "../components/TimerRing";
import QuoteCard from "../components/QuoteCard";
import TaskList from "../components/TaskList";
import { useTimer } from "../hooks/useTimer";
import { useToast } from "../context/ToastContext";
import { playChime, unlockAudio } from "../utils/sound";
import { todayStr } from "../utils/format";

const PREFS_KEY = "fb_prefs";
const PRESETS = [
  { label: "Classic 25/5", focus: 25, brk: 5 },
  { label: "Deep 50/10", focus: 50, brk: 10 },
  { label: "Quick 15/3", focus: 15, brk: 3 },
];

const loadPrefs = () => {
  try {
    return { focus: 25, brk: 5, ...JSON.parse(localStorage.getItem(PREFS_KEY) || "{}") };
  } catch {
    return { focus: 25, brk: 5 };
  }
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, Number(value) || min));

export default function Focus() {
  const toast = useToast();
  const [prefs, setPrefs] = useState(loadPrefs);
  const [activeTaskId, setActiveTaskId] = useState(null);

  const setPref = (next) => {
    const merged = { ...prefs, ...next };
    setPrefs(merged);
    localStorage.setItem(PREFS_KEY, JSON.stringify(merged));
  };

  const saveSession = useCallback(
    async (payload, message, type) => {
      try {
        await api.post("/api/sessions", { day: todayStr(), ...payload });
        toast(message, type);
      } catch (err) {
        toast(`Could not save your session: ${err.message}`, "error");
      }
    },
    [toast]
  );

  const timer = useTimer({
    focusMinutes: prefs.focus,
    breakMinutes: prefs.brk,
    onFocusDone: (p) => {
      playChime();
      saveSession({ ...p, breakSeconds: 0, completed: true }, "Focus session complete. Time for a break 🧘", "success");
    },
    onBreakDone: (p) => {
      playChime();
      saveSession({ focusSeconds: 0, distractions: 0, breakSeconds: p.breakSeconds, completed: true }, "Break over. Back to focus 💪", "info");
    },
    onGiveUp: (p) => {
      saveSession({ ...p, breakSeconds: 0, completed: false }, "Session ended early. A bee lost its way 🐝", "error");
    },
  });

  const started = timer.elapsed > 0 || timer.running;
  const score = Math.max(100 - timer.distractions * 10, 0);

  const onStart = () => {
    unlockAudio();
    timer.start();
  };

  return (
    <div className="focus-layout">
      <div className="focus-main">
        <section className="card timer-card">
          <TimerRing left={timer.left} total={timer.total} mode={timer.mode} running={timer.running} />

          <div className="timer-meta">
            <span className="pill">Distractions: {timer.distractions}</span>
            <span className={score >= 80 ? "pill pill-good" : score >= 50 ? "pill" : "pill pill-bad"}>
              Focus score: {score}
            </span>
          </div>

          <div className="timer-controls">
            {timer.running ? (
              <button className="btn btn-primary btn-lg" onClick={timer.pause}>Pause</button>
            ) : (
              <button className="btn btn-primary btn-lg" onClick={onStart}>
                {started ? "Resume" : "Start focusing"}
              </button>
            )}
            <button className="btn btn-ghost" onClick={timer.giveUp} disabled={!started}>
              End session
            </button>
            <button className="btn btn-ghost" onClick={timer.addDistraction} disabled={!timer.running || timer.mode !== "focus"}>
              I got distracted 😅
            </button>
          </div>

          <div className="timer-settings">
            <div className="presets">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  className={prefs.focus === p.focus && prefs.brk === p.brk ? "chip chip-on" : "chip"}
                  disabled={started}
                  onClick={() => setPref({ focus: p.focus, brk: p.brk })}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="setting-row">
              <label className="field-inline">
                Focus (min)
                <input
                  className="input input-sm"
                  type="number"
                  min="1"
                  max="120"
                  value={prefs.focus}
                  disabled={started}
                  onChange={(e) => setPref({ focus: clamp(e.target.value, 1, 120) })}
                />
              </label>
              <label className="field-inline">
                Break (min)
                <input
                  className="input input-sm"
                  type="number"
                  min="1"
                  max="60"
                  value={prefs.brk}
                  disabled={started}
                  onChange={(e) => setPref({ brk: clamp(e.target.value, 1, 60) })}
                />
              </label>
            </div>
            {started && <p className="muted">Settings unlock again when the session ends.</p>}
          </div>
        </section>
      </div>

      <div className="focus-side">
        <QuoteCard />
        <TaskList activeId={activeTaskId} onActive={setActiveTaskId} />
      </div>
    </div>
  );
}
