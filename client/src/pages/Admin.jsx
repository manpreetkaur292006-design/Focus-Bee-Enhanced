import { useCallback, useEffect, useState } from "react";
import { api } from "../api/client";
import { useToast } from "../context/ToastContext";

export default function Admin() {
  const toast = useToast();
  const [overview, setOverview] = useState(null);
  const [users, setUsers] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [quote, setQuote] = useState({ text: "", author: "" });

  const load = useCallback(async () => {
    try {
      const [o, u, q] = await Promise.all([
        api.get("/api/admin/overview"),
        api.get("/api/admin/users"),
        api.get("/api/quotes"),
      ]);
      setOverview(o);
      setUsers(u);
      setQuotes(q);
    } catch (err) {
      toast(err.message, "error");
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  const changeRole = async (u) => {
    try {
      await api.put(`/api/admin/users/${u._id}/role`, { role: u.role === "admin" ? "user" : "admin" });
      load();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  const removeUser = async (u) => {
    if (!window.confirm(`Delete ${u.name} and all their data?`)) return;
    try {
      await api.del(`/api/admin/users/${u._id}`);
      toast("User deleted", "info");
      load();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  const addQuote = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/quotes", quote);
      setQuote({ text: "", author: "" });
      load();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  const removeQuote = async (q) => {
    try {
      await api.del(`/api/quotes/${q._id}`);
      load();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  if (!overview) return <p className="page-loading">Loading admin tools...</p>;

  return (
    <div className="page">
      <h1 className="page-title">Admin</h1>

      <div className="stat-grid">
        {[
          ["Users", overview.users],
          ["Focus sessions", overview.sessions],
          ["Tasks", overview.tasks],
          ["Focus minutes", overview.focusMinutes],
        ].map(([label, value]) => (
          <div className="card stat-card" key={label}>
            <div className="stat-label">{label}</div>
            <div className="stat-value">{value}</div>
          </div>
        ))}
      </div>

      <section className="card">
        <h2 className="card-title">Users</h2>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td className="row-actions">
                    <button className="btn btn-ghost btn-sm" onClick={() => changeRole(u)}>
                      Make {u.role === "admin" ? "user" : "admin"}
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => removeUser(u)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <h2 className="card-title">Motivational quotes</h2>
        <form className="quote-form" onSubmit={addQuote}>
          <input className="input" placeholder="Quote text" value={quote.text} onChange={(e) => setQuote({ ...quote, text: e.target.value })} maxLength={240} required />
          <input className="input" placeholder="Author" value={quote.author} onChange={(e) => setQuote({ ...quote, author: e.target.value })} maxLength={60} />
          <button className="btn btn-primary" type="submit">Add quote</button>
        </form>
        <ul className="history">
          {quotes.map((q) => (
            <li key={q._id}>
              <div>
                <strong>“{q.text}”</strong>
                <p className="muted">{q.author}</p>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => removeQuote(q)}>Remove</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
