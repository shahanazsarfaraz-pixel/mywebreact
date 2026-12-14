
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-lg py-3">
      <div className="container">

        <Link className="navbar-brand fw-bold fs-3" to="/">
          <span className="text-warning">My</span> Website
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#myNavbar"
          aria-controls="myNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="myNavbar">
          <div className="navbar-nav ms-auto gap-lg-3">

            <NavLink
              className="nav-link fw-semibold"
              to="/"
            >
              Home
            </NavLink>

            <NavLink
              className="nav-link fw-semibold"
              to="/about"
            >
              About
            </NavLink>

            <NavLink
              className="nav-link fw-semibold"
              to="/contact"
            >
              Contact
            </NavLink>

          </div>

          <Link
            to="/contact"
            className="btn btn-warning fw-bold rounded-pill ms-lg-4 mt-3 mt-lg-0 px-4"
          >
            Get Started
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
