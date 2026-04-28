import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const favCount = useSelector(
    (state) => state.movies.movies.filter((m) => m.isFavorite).length
  );

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <nav className="navbar-links">
          <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>
            Now Playing
          </Link>
          <Link to="/add" className={`nav-link ${isActive("/add") ? "active" : ""}`}>
            Add Movie
          </Link>
          <Link
            to="/favorites"
            className={`nav-link nav-link--fav ${isActive("/favorites") ? "active" : ""}`}
          >
            Favourites
            {favCount > 0 && (
              <span className="nav-fav-badge">{favCount}</span>
            )}
          </Link>
          <Link to="/about" className={`nav-link ${isActive("/about") ? "active" : ""}`}>
            About
          </Link>
          <Link to="/contact" className={`nav-link ${isActive("/contact") ? "active" : ""}`}>
            Contact
          </Link>
          <Link to="/login" className={`nav-link ${isActive("/login") ? "active" : ""}`}>
            Sign Up
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
