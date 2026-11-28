// The user's hive: one honeycomb cell per bee earned, and the next cell fills as they focus.
const R = 26;
const COLS = 4;
const ROWS = 3;
const MAX_CELLS = COLS * ROWS;
const DEPTH = 4;

const hexPoints = (cx, cy) =>
  Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 180) * (60 * i - 30);
    return `${(cx + R * Math.cos(angle)).toFixed(1)},${(cy + R * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");

export default function HiveGrid({ bees, progress }) {
  const cells = [];
  for (let i = 0; i < MAX_CELLS; i += 1) {
    const row = Math.floor(i / COLS);
    const col = i % COLS;
    const cx = 44 + col * (R * 1.732 + 3) + (row % 2 ? (R * 1.732 + 3) / 2 : 0);
    const cy = 34 + row * (R * 1.5 + 3);

    const filled = i < bees;
    const growing = i === bees;
    cells.push(
      <g key={i}>
        <polygon points={hexPoints(cx, cy + DEPTH)} className="cell-side" />
        <polygon
          points={hexPoints(cx, cy)}
          className={filled ? "cell cell-full" : growing ? "cell cell-growing" : "cell"}
          style={growing ? { fillOpacity: 0.15 + (progress / 100) * 0.75 } : undefined}
        />
        {filled && (
          <text x={cx} y={cy + 7} textAnchor="middle" fontSize="20">
            🐝
          </text>
        )}
      </g>
    );
  }

  return (
    <div>
      <svg
        className="hive-svg"
        viewBox="0 0 330 160"
        role="img"
        aria-label={`Your hive has ${bees} bees`}
      >
        {cells}
      </svg>
      {bees > MAX_CELLS && <p className="muted">+{bees - MAX_CELLS} more bees in your hive</p>}
    </div>
  );
}
