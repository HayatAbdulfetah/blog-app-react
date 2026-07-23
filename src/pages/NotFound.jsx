import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "60px" }}>
      <h1>404</h1>

      <p>Page Not Found</p>

      <Link to="/">Go Home</Link>
    </div>
  );
}

export default NotFound;
