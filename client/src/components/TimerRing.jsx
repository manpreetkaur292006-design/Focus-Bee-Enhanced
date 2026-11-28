import { formatClock } from "../utils/format";

const RADIUS = 104;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function TimerRing({ left, total, mode, running }) {
  const progress = total === 0 ? 0 : (total - left) / total;

  return (
    <div className={`ring-wrap ${mode}`}>
      <svg viewBox="0 0 240 240" className="ring-svg" aria-hidden="true">
        <circle className="ring-track" cx="120" cy="120" r={RADIUS} />
        <circle
          className="ring-progress"
          cx="120"
          cy="120"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>

      {running && (
        <div className="ring-orbit" aria-hidden="true">
          <span className="ring-bee">🐝</span>
        </div>
      )}

      <div className="ring-center">
        <div className="ring-time" role="timer" aria-live="off">
          {formatClock(left)}
        </div>
        <div className="ring-mode">{mode === "focus" ? "Focus time" : "Break time"}</div>
      </div>
    </div>
  );
}
