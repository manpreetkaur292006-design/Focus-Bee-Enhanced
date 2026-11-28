import { useCallback, useEffect, useState } from "react";
import { api } from "../api/client";
import { useToast } from "../context/ToastContext";

export default function TaskList({ activeId, onActive }) {
  const toast = useToast();
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  const load = useCallback(async () => {
    try {
      setTasks(await api.get("/api/tasks"));
    } catch (err) {
      toast(err.message, "error");
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  const addTask = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const task = await api.post("/api/tasks", { text });
      setTasks((list) => [...list, task]);
      setText("");
    } catch (err) {
      toast(err.message, "error");
    }
  };

  const toggle = async (task) => {
    try {
      const updated = await api.put(`/api/tasks/${task._id}`, { completed: !task.completed });
      setTasks((list) => list.map((t) => (t._id === task._id ? updated : t)));
    } catch (err) {
      toast(err.message, "error");
    }
  };

  const remove = async (task) => {
    try {
      await api.del(`/api/tasks/${task._id}`);
      setTasks((list) => list.filter((t) => t._id !== task._id));
      if (activeId === task._id) onActive(null);
    } catch (err) {
      toast(err.message, "error");
    }
  };

  const done = tasks.filter((t) => t.completed).length;
  const percent = tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100);

  return (
    <section className="card">
      <h2 className="card-title">Today's tasks</h2>

      <form className="task-add" onSubmit={addTask}>
        <input
          className="input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What will you work on?"
          maxLength={120}
          aria-label="New task"
        />
        <button className="btn btn-primary" type="submit">Add task</button>
      </form>

      {tasks.length > 0 && (
        <>
          <div className="progress" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
          <p className="muted">{done} of {tasks.length} done, {tasks.length - done} left</p>
        </>
      )}

      {tasks.length === 0 ? (
        <p className="empty">No tasks yet. Add one above, then start the timer.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task._id} className={task.completed ? "task-item done" : "task-item"}>
              <label className="task-main">
                <input type="checkbox" checked={task.completed} onChange={() => toggle(task)} />
                <span className="task-text">{task.text}</span>
              </label>
              <div className="task-actions">
                {!task.completed && (
                  <button
                    className={activeId === task._id ? "chip chip-on" : "chip"}
                    onClick={() => onActive(activeId === task._id ? null : task._id)}
                  >
                    {activeId === task._id ? "Working on it" : "Focus on this"}
                  </button>
                )}
                <button className="icon-btn" onClick={() => remove(task)} aria-label={`Delete ${task.text}`}>
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
