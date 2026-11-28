import { Link, NavLink, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function NavBar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="FocusBee home">
          <Logo size={38} />
          <span>FocusBee</span>
        </Link>

        <nav className="nav-links" aria-label="Main">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          {user && (
            <>
              <NavLink to="/focus" className={linkClass}>Focus Zone</NavLink>
              <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
              <NavLink to="/stats" className={linkClass}>Stats</NavLink>
              <NavLink to="/hive" className={linkClass}>Hive</NavLink>
              {user.role === "admin" && (
                <NavLink to="/admin" className={linkClass}>Admin</NavLink>
              )}
            </>
          )}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          {user ? (
            <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
              Log out
            </button>
          ) : (
            <Link className="btn btn-primary btn-sm" to="/login">
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
