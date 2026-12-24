import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section>
      <h1>404</h1>
      <p>Sorry, the page you're looking for doesn't exist.</p>

      <Link to="/">Return Home</Link>
    </section>
  );
}

export default NotFound;
