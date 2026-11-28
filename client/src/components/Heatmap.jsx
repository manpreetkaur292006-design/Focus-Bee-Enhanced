const level = (minutes) => {
  if (minutes === 0) return 0;
  if (minutes < 30) return 1;
  if (minutes < 60) return 2;
  if (minutes < 120) return 3;
  return 4;
};

// 12 weeks of focus, one square per day, like a calendar of honey.
export default function Heatmap({ data }) {
  if (!data || data.length === 0) return null;

  // Pad the start so the first column begins on Sunday.
  const offset = new Date(`${data[0].day}T00:00:00`).getDay();
  const cells = [...Array(offset).fill(null), ...data];

  return (
    <div>
      <div className="heatmap" role="img" aria-label="Focus minutes per day for the last 12 weeks">
        {cells.map((cell, i) =>
          cell ? (
            <div
              key={cell.day}
              className={`heat-cell l${level(cell.minutes)}`}
              title={`${cell.day}: ${cell.minutes} min`}
            />
          ) : (
            <div key={`pad-${i}`} className="heat-cell pad" />
          )
        )}
      </div>
      <div className="heat-legend">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((l) => (
          <div key={l} className={`heat-cell l${l}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
