import { Link, NavLink } from "react-router-dom";
import { CalendarDays, Plus } from "lucide-react";

function Navbar() {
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

        <Link to="/create-event" className="nav-cta">
          <Plus size={18} />
          <span>Create Event</span>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
