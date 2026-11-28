import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import { useAuth } from "../context/AuthContext";

export default function Auth() {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state && location.state.from) || "/focus";

  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={redirectTo} replace />;

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (mode === "register" && form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setBusy(true);
    try {
      if (mode === "login") {
        await login({ email: form.email, password: form.password });
      } else {
        await register(form);
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const isLogin = mode === "login";

  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={submit} noValidate>
        <Logo size={56} />
        <h1>{isLogin ? "Welcome back" : "Join the hive"}</h1>
        <p className="muted">
          {isLogin ? "Log in to continue your streak." : "Create an account to save your focus sessions."}
        </p>

        {!isLogin && (
          <label className="field">
            Name
            <input className="input" name="name" value={form.name} onChange={change} autoComplete="name" required />
          </label>
        )}
        <label className="field">
          Email
          <input className="input" type="email" name="email" value={form.email} onChange={change} autoComplete="email" required />
        </label>
        <label className="field">
          Password
          <input
            className="input"
            type="password"
            name="password"
            value={form.password}
            onChange={change}
            autoComplete={isLogin ? "current-password" : "new-password"}
            required
          />
        </label>

        {error && <p className="form-error" role="alert">{error}</p>}

        <button className="btn btn-primary btn-block" type="submit" disabled={busy}>
          {busy ? "Please wait..." : isLogin ? "Log in" : "Create account"}
        </button>

        <button
          type="button"
          className="link-btn"
          onClick={() => {
            setMode(isLogin ? "register" : "login");
            setError("");
          }}
        >
          {isLogin ? "New here? Create an account" : "Already have an account? Log in"}
        </button>
      </form>
    </div>
  );
}
