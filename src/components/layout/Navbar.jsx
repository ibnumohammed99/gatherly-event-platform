import { Link, NavLink } from "react-router-dom";
import { CalendarDays, Plus, Sun, Moon } from "lucide-react";

function Navbar({ theme, toggleTheme }) {
  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <CalendarDays size={22} />
          </span>

          <span>Gatherly</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>
            Discover
          </NavLink>

          <NavLink to="/about">About</NavLink>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            aria-pressed={theme === "dark"}
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          <Link to="/create-event" className="nav-cta">
            <Plus size={18} />
            <span>Create Event</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
