import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <Link to="/" className="footer-brand">
          <CalendarDays size={20} />
          <span>Gatherly</span>
        </Link>

        <p>Discover events. Create experiences. Bring people together.</p>

        <span className="footer-copyright">
          © {new Date().getFullYear()} Gatherly. All rights reserved.
          <span aria-hidden="true"> · </span>
          Built by <strong>Miftahudin Mohammed</strong>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
