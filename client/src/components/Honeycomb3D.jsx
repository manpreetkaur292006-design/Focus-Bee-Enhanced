import Logo from "./Logo";

// A tightly fitted honeycomb: one dark centre cell for the queen bee,
// six cells around it (some full of honey, some still empty wax).
const R = 62;
const GAP = 7;
const DEPTH = 10;
const CENTER = 200;
const STEP = Math.sqrt(3) * R + GAP;
const RING_TYPES = ["honey", "wax", "amber", "wax", "honey", "amber"];

const hexPoints = (cx, cy, r = R) =>
  Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 180) * (60 * i - 30);
    return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");

const CELLS = [
  { x: CENTER, y: CENTER, type: "center", delay: 0 },
  ...RING_TYPES.map((type, i) => {
    const angle = (Math.PI / 180) * 60 * i;
    return {
      x: CENTER + STEP * Math.cos(angle),
      y: CENTER + STEP * Math.sin(angle),
      type,
      delay: i * -0.85,
    };
  }),
].sort((a, b) => a.y - b.y); // draw top cells first so lower cells overlap them correctly

export default function Honeycomb3D() {
  return (
    <div className="comb-stage" aria-hidden="true">
      <div className="comb-floor" />
      <div className="comb-tilt">
        <svg className="comb-svg" viewBox="0 0 400 400">
          <defs>
            <linearGradient id="gHoney" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffd54a" />
              <stop offset="1" stopColor="#f0a800" />
            </linearGradient>
            <linearGradient id="gAmber" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffe68f" />
              <stop offset="1" stopColor="#ffc72e" />
            </linearGradient>
            <linearGradient id="gDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#4d3611" />
              <stop offset="1" stopColor="#2a1d0b" />
            </linearGradient>
          </defs>

          {CELLS.map((cell, i) => (
            <g key={i} className="comb-cell" style={{ animationDelay: `${cell.delay}s` }}>
              <polygon points={hexPoints(cell.x, cell.y + DEPTH)} className="comb-side" />
              <polygon points={hexPoints(cell.x, cell.y)} className={`comb-top comb-${cell.type}`} />
              {cell.type === "wax" && (
                <polygon points={hexPoints(cell.x, cell.y + 2, R * 0.66)} className="comb-wax-inner" />
              )}
              {(cell.type === "honey" || cell.type === "amber") && (
                <ellipse
                  cx={cell.x - 20}
                  cy={cell.y - 28}
                  rx="17"
                  ry="6"
                  className="comb-shine"
                  transform={`rotate(-28 ${cell.x - 20} ${cell.y - 28})`}
                />
              )}
            </g>
          ))}
        </svg>

        <Logo size={124} flap className="comb-bee" />
        <div className="comb-orbit">
          <Logo size={34} flap className="comb-orbit-bee" />
        </div>
      </div>
    </div>
  );
}
