import { Link } from "react-router-dom";
import Honeycomb3D from "../components/Honeycomb3D";
import FlyingBees from "../components/FlyingBees";
import TiltCard from "../components/TiltCard";
import { useAuth } from "../context/AuthContext";

const FEATURES = [
  { icon: "⏱️", title: "Pomodoro timer", text: "Pick your own focus and break length. A chime tells you when to switch." },
  { icon: "🐝", title: "Grow a hive", text: "Every 30 minutes of focus earns a bee. End a session early and a bee flies away." },
  { icon: "📊", title: "See your habits", text: "Charts by week, month and year show where your time and distractions go." },
  { icon: "🏅", title: "Earn achievements", text: "Unlock badges as you build streaks, finish tasks and stay distraction free." },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <>
      <section className="hero">
        <FlyingBees />
        <div className="hero-copy">
          <h1 className="hero-title">Build a hive out of your focus time</h1>
          <p className="hero-sub">
            FocusBee tracks your focus sessions and distractions, then turns your effort
            into bees, streaks and charts you will actually want to look at.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary btn-lg" to={user ? "/focus" : "/login"}>
              {user ? "Go to the Focus Zone" : "Start focusing free"}
            </Link>
            {user && (
              <Link className="btn btn-ghost btn-lg" to="/dashboard">
                See your hive
              </Link>
            )}
          </div>
        </div>
        <Honeycomb3D />
      </section>

      <section className="features" aria-label="Features">
        {FEATURES.map((f) => (
          <TiltCard key={f.title} className="card feature">
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p className="muted">{f.text}</p>
          </TiltCard>
        ))}
      </section>
    </>
  );
}
