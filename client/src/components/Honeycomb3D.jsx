// A floating honeycomb built from CSS 3D transforms. The hero's centrepiece.
const CELLS = [
  { x: 0, y: 0, z: 40, c: "hex-honey" },
  { x: -92, y: 0, z: 0, c: "hex-amber" },
  { x: 92, y: 0, z: 0, c: "hex-dark" },
  { x: -46, y: -80, z: 20, c: "hex-dark" },
  { x: 46, y: -80, z: -10, c: "hex-honey" },
  { x: -46, y: 80, z: -10, c: "hex-honey" },
  { x: 46, y: 80, z: 20, c: "hex-amber" },
];

export default function Honeycomb3D() {
  return (
    <div className="hive3d" aria-hidden="true">
      <div className="hive3d-inner">
        {CELLS.map((cell, i) => (
          <div
            key={i}
            className={`hex ${cell.c}`}
            style={{ transform: `translate3d(${cell.x}px, ${cell.y}px, ${cell.z}px)`, animationDelay: `${i * -0.7}s` }}
          >
            {i === 0 && <span className="hex-bee">🐝</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
