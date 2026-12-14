
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-5">

      <div className="container">

        <div className="row g-4">

          {/* Website Info */}
          <div className="col-lg-4 col-md-6">
            <h3 className="fw-bold">
              <span className="text-warning">My</span> Website
            </h3>

            <p className="text-secondary mt-3">
              Welcome to our website. We provide quality services
              and the best experience for our visitors.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold mb-3">Quick Links</h5>

            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-secondary text-decoration-none">
                  Home
                </Link>
              </li>

              <li className="mb-2">
                <Link to="/about" className="text-secondary text-decoration-none">
                  About Us
                </Link>
              </li>

              <li className="mb-2">
                <Link to="/contact" className="text-secondary text-decoration-none">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold mb-3">Contact Info</h5>

            <p className="text-secondary mb-2">
              <i className="bi bi-envelope me-2 text-warning"></i>
              info@mywebsite.com
            </p>

            <p className="text-secondary mb-2">
              <i className="bi bi-telephone me-2 text-warning"></i>
              +92 300 1234567
            </p>

            <p className="text-secondary">
              <i className="bi bi-geo-alt me-2 text-warning"></i>
              Pakistan
            </p>
          </div>

        </div>

        <hr className="border-secondary mt-4" />

        <div className="text-center pt-2">
          <p className="text-secondary mb-0">
            © 2026 My Website. All Rights Reserved.
          </p>
        </div>

      </div>

    </footer>
  );
}

export default Footer;
