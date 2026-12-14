
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary bg-gradient text-white py-5 overflow-hidden">
        <div className="container py-5">
          <div className="row align-items-center g-5">

            <div className="col-lg-7">
              <span className="badge bg-warning text-dark rounded-pill px-3 py-2 mb-3">
                ✨ Welcome To Our Website
              </span>

              <h1 className="display-3 fw-bold">
                Build Your Digital Future With Us
              </h1>

              <p className="lead mt-4 text-white-50">
                We create amazing experiences with modern
                technology and creative ideas.
              </p>

              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link to="/about" className="btn btn-warning btn-lg shadow">
                  Learn More →
                </Link>

                <Link to="/contact" className="btn btn-outline-light btn-lg">
                  Contact Us
                </Link>
              </div>

              <div className="row mt-5 text-center text-md-start">
                <div className="col-4">
                  <h2 className="fw-bold text-warning">100+</h2>
                  <p>Projects</p>
                </div>

                <div className="col-4">
                  <h2 className="fw-bold text-warning">50+</h2>
                  <p>Clients</p>
                </div>

                <div className="col-4">
                  <h2 className="fw-bold text-warning">24/7</h2>
                  <p>Support</p>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="position-relative">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
                  className="img-fluid rounded-4 shadow-lg"
                  alt="Modern workspace"
                />

                <div className="position-absolute bottom-0 start-0 translate-middle-y ms-2">
                  <span className="badge bg-warning text-dark p-3 shadow fs-6">
                    🚀 Creative Ideas
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="container py-5">

        <div className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary px-3 py-2">
            WHAT WE DO
          </span>

          <h2 className="display-5 fw-bold mt-3">
            Our <span className="text-primary">Services</span>
          </h2>

          <p className="text-secondary">
            What we offer to our customers
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="card border-0 shadow h-100 text-center p-4">
              <div className="display-3 text-primary">💻</div>
              <h4 className="fw-bold mt-3">Web Development</h4>
              <p className="text-secondary">
                We build modern and responsive websites.
              </p>
              <Link to="/about" className="text-primary text-decoration-none fw-bold">
                Learn More →
              </Link>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow h-100 text-center p-4">
              <div className="display-3 text-primary">🎨</div>
              <h4 className="fw-bold mt-3">Web Design</h4>
              <p className="text-secondary">
                Creative and attractive website designs.
              </p>
              <Link to="/about" className="text-primary text-decoration-none fw-bold">
                Learn More →
              </Link>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow h-100 text-center p-4">
              <div className="display-3 text-primary">🚀</div>
              <h4 className="fw-bold mt-3">Digital Solutions</h4>
              <p className="text-secondary">
                Smart solutions for your business growth.
              </p>
              <Link to="/about" className="text-primary text-decoration-none fw-bold">
                Learn More →
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* About Banner */}
      <section className="container py-5">
        <div className="bg-dark bg-gradient text-white rounded-4 shadow p-5 text-center">
          <h2 className="display-5 fw-bold">
            Ready To Start Your Project?
          </h2>

          <p className="lead text-white-50 mt-3">
            Let's create something amazing together.
          </p>

          <Link to="/contact" className="btn btn-warning btn-lg mt-3">
            Get Started →
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
