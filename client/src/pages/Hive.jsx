import { useEffect, useState } from "react";
import { api } from "../api/client";
import { useToast } from "../context/ToastContext";
import { formatDuration } from "../utils/format";

export default function Hive() {
  const toast = useToast();
  const [board, setBoard] = useState(null);

  useEffect(() => {
    api
      .get("/api/hive/leaderboard")
      .then(setBoard)
      .catch((err) => toast(err.message, "error"));
  }, [toast]);

  if (!board) return <p className="page-loading">Counting bees...</p>;

  return (
    <div className="page">
      <h1 className="page-title">The Hive leaderboard</h1>
      <p className="muted">Hives are ranked by bees earned. One bee for every 30 focused minutes, minus one for each ended-early session.</p>

      <section className="card">
        {board.length === 0 ? (
          <p className="empty">No hives yet. Finish a focus session to put yours on the board.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Beekeeper</th>
                <th>Bees</th>
                <th>Total focus</th>
              </tr>
            </thead>
            <tbody>
              {board.map((r) => (
                <tr key={r.id} className={r.isMe ? "me" : ""}>
                  <td>{r.rank === 1 ? "👑" : r.rank}</td>
                  <td>{r.name}{r.isMe ? " (you)" : ""}</td>
                  <td>{r.bees} 🐝</td>
                  <td>{formatDuration(r.focusMinutes * 60)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
