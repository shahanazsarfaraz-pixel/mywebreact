
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary bg-gradient text-white py-5">
        <div className="container py-5 text-center">
          <span className="badge bg-warning text-dark rounded-pill px-4 py-2 mb-3">
            ✨ GET TO KNOW US
          </span>

          <h1 className="display-2 fw-bold">
            About Our Company
          </h1>

          <p className="lead text-white-50 mt-3 mx-auto" style={{ maxWidth: "650px" }}>
            We turn creative ideas into amazing digital experiences.
            Discover our story, passion and commitment to excellence.
          </p>

          <Link to="/contact" className="btn btn-warning btn-lg mt-3 shadow">
            Let's Work Together →
          </Link>
        </div>
      </section>

      {/* Who We Are */}
      <section className="container py-5">
        <div className="row align-items-center g-5">

          <div className="col-lg-6">
            <div className="position-relative">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
                className="img-fluid rounded-4 shadow-lg"
                alt="Our team working together"
              />

              <div className="position-absolute bottom-0 end-0 bg-warning p-4 rounded-4 shadow m-3">
                <h2 className="fw-bold mb-0">5+</h2>
                <p className="mb-0 fw-semibold">Years Experience</p>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <span className="badge bg-primary-subtle text-primary px-3 py-2">
              WHO WE ARE
            </span>

            <h2 className="display-5 fw-bold mt-3">
              We Build Ideas Into <span className="text-primary">Reality</span>
            </h2>

            <p className="text-secondary mt-4 fs-5">
              We are a passionate team of creative thinkers,
              designers and developers dedicated to creating
              outstanding digital experiences.
            </p>

            <p className="text-secondary">
              Our mission is to help businesses grow through
              modern technology, innovative solutions and
              exceptional customer service.
            </p>

            <div className="row g-3 mt-3">
              <div className="col-6">
                <h5 className="fw-bold">✓ Quality Work</h5>
                <p className="text-secondary small">Best results every time.</p>
              </div>

              <div className="col-6">
                <h5 className="fw-bold">✓ Expert Team</h5>
                <p className="text-secondary small">Creative professionals.</p>
              </div>
            </div>

            <Link to="/contact" className="btn btn-primary btn-lg mt-3 shadow">
              Contact Our Team →
            </Link>
          </div>

        </div>
      </section>

      {/* Statistics */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row text-center g-4">

            <div className="col-6 col-lg-3">
              <div className="p-4 bg-white rounded-4 shadow-sm h-100">
                <div className="display-5">😊</div>
                <h2 className="fw-bold text-primary mt-2">100+</h2>
                <p className="text-secondary mb-0">Happy Customers</p>
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <div className="p-4 bg-white rounded-4 shadow-sm h-100">
                <div className="display-5">🚀</div>
                <h2 className="fw-bold text-primary mt-2">50+</h2>
                <p className="text-secondary mb-0">Projects Completed</p>
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <div className="p-4 bg-white rounded-4 shadow-sm h-100">
                <div className="display-5">🏆</div>
                <h2 className="fw-bold text-primary mt-2">5+</h2>
                <p className="text-secondary mb-0">Years Experience</p>
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <div className="p-4 bg-white rounded-4 shadow-sm h-100">
                <div className="display-5">⭐</div>
                <h2 className="fw-bold text-primary mt-2">24/7</h2>
                <p className="text-secondary mb-0">Customer Support</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary px-3 py-2">
            OUR PURPOSE
          </span>

          <h2 className="display-5 fw-bold mt-3">
            Mission & Vision
          </h2>

          <p className="text-secondary">
            The values that guide everything we do.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-6">
            <div className="card border-0 shadow-lg rounded-4 p-4 h-100">
              <div className="display-3">🎯</div>
              <h3 className="fw-bold text-primary mt-3">Our Mission</h3>
              <p className="text-secondary">
                Our mission is to provide innovative digital
                solutions that help businesses achieve their
                goals and build a successful future.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card border-0 shadow-lg rounded-4 p-4 h-100">
              <div className="display-3">🌍</div>
              <h3 className="fw-bold text-primary mt-3">Our Vision</h3>
              <p className="text-secondary">
                Our vision is to become a trusted digital partner
                known for creativity, quality, innovation and
                customer satisfaction.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-primary bg-gradient text-white py-5">
        <div className="container py-4">

          <div className="text-center mb-5">
            <span className="badge bg-warning text-dark px-3 py-2">
              WHY CHOOSE US
            </span>

            <h2 className="display-5 fw-bold mt-3">
              What Makes Us Different?
            </h2>

            <p className="text-white-50">
              We care about your success as much as you do.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="text-center p-4 bg-white bg-opacity-10 rounded-4 h-100">
                <div className="display-3">💡</div>
                <h4 className="fw-bold mt-3">Creative Ideas</h4>
                <p className="text-white-50">
                  We bring fresh ideas and innovative thinking
                  to every project.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="text-center p-4 bg-white bg-opacity-10 rounded-4 h-100">
                <div className="display-3">⚡</div>
                <h4 className="fw-bold mt-3">Fast Delivery</h4>
                <p className="text-white-50">
                  We value your time and deliver quality work
                  within deadlines.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="text-center p-4 bg-white bg-opacity-10 rounded-4 h-100">
                <div className="display-3">🤝</div>
                <h4 className="fw-bold mt-3">Trusted Support</h4>
                <p className="text-white-50">
                  We build lasting relationships through
                  reliable customer support.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container py-5">
        <div className="bg-dark rounded-4 shadow-lg text-white text-center p-5">
          <h2 className="display-5 fw-bold">
            Let's Build Something Amazing!
          </h2>

          <p className="lead text-white-50 mt-3">
            Have an idea? We are ready to make it happen.
          </p>

          <Link to="/contact" className="btn btn-warning btn-lg mt-3 px-5">
            Get In Touch →
          </Link>
        </div>
      </section>
    </>
  );
}

export default About;
