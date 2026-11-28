// 1500 seconds -> "25:00"
export const formatClock = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

// 4500 seconds -> "1h 15m"
export const formatDuration = (seconds) => {
  const totalMinutes = Math.floor(seconds / 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
};

// Local date as "2026-11-28" (matches what the backend stores)
export const todayStr = () => new Date().toLocaleDateString("en-CA");

export const labelFor = (range, label) => {
  if (range === "year") {
    return new Date(`${label}-01T00:00:00`).toLocaleDateString("en", {
      month: "short",
      year: "2-digit",
    });
  }
  return new Date(`${label}T00:00:00`).toLocaleDateString("en", {
    month: "short",
    day: "numeric",
  });
};
