import { Link }
from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">
        Dashboard
      </Link>

      <Link to="/map">
        Weather Map
      </Link>

      <Link to="/planner">
        Planner
      </Link>
    </nav>
  );
}

export default Navbar;