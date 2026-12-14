
function Contact() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-dark text-white py-5">
        <div className="container py-5">
          <div className="row align-items-center g-4">

            <div className="col-lg-8">
              <span className="badge bg-warning text-dark rounded-pill px-3 py-2">
                GET IN TOUCH
              </span>

              <h1 className="display-2 fw-bold mt-4">
                Let's Start Something
                <span className="text-warning"> Amazing.</span>
              </h1>

              <p className="lead text-white-50 mt-3">
                Have a project in mind? We would love to hear
                your ideas and help you bring them to life.
              </p>
            </div>

            <div className="col-lg-4 text-lg-end">
              <div className="display-1">👋</div>
              <p className="text-warning fw-semibold">
                We're here to help!
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT MAIN SECTION */}
      <section className="container py-5">
        <div className="row g-4">

          {/* LEFT INFORMATION */}
          <div className="col-lg-4">

            <div className="bg-primary bg-gradient text-white rounded-4 p-4 p-lg-5 shadow h-100">

              <h3 className="fw-bold mb-3">
                Contact Information
              </h3>

              <p className="text-white-50 mb-5">
                Say hello! Our team is always ready to help
                you with your next big idea.
              </p>

              <div className="d-flex align-items-center mb-4">
                <div className="bg-white text-primary rounded-3 p-3 fs-4 me-3">
                  📍
                </div>

                <div>
                  <small className="text-white-50">OUR LOCATION</small>
                  <h6 className="fw-bold mb-0">
                    Karachi, Pakistan
                  </h6>
                </div>
              </div>

              <div className="d-flex align-items-center mb-4">
                <div className="bg-white text-primary rounded-3 p-3 fs-4 me-3">
                  ✉️
                </div>

                <div>
                  <small className="text-white-50">EMAIL US</small>
                  <a
                    href="mailto:info@mywebsite.com"
                    className="d-block text-white fw-bold text-decoration-none"
                  >
                    info@mywebsite.com
                  </a>
                </div>
              </div>

              <div className="d-flex align-items-center mb-5">
                <div className="bg-white text-primary rounded-3 p-3 fs-4 me-3">
                  📞
                </div>

                <div>
                  <small className="text-white-50">CALL US</small>
                  <a
                    href="tel:+923001234567"
                    className="d-block text-white fw-bold text-decoration-none"
                  >
                    +92 300 1234567
                  </a>
                </div>
              </div>

              <hr className="border-light opacity-50" />

              <h5 className="fw-bold mt-4 mb-3">
                Follow Our Journey
              </h5>

              <div className="d-flex gap-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-light rounded-circle"
                >
                  f
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-light rounded-circle"
                >
                  ◎
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-light rounded-circle"
                >
                  in
                </a>
              </div>

            </div>
          </div>

          {/* RIGHT CONTACT FORM */}
          <div className="col-lg-8">

            <div className="bg-white rounded-4 shadow-lg p-4 p-lg-5 border">

              <span className="badge bg-warning text-dark px-3 py-2">
                SEND US A MESSAGE
              </span>

              <h2 className="fw-bold mt-3">
                Let's Talk About Your Project
              </h2>

              <p className="text-secondary mb-4">
                Fill in the details and our team will get back to you.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you! Your message has been submitted.");
                  e.target.reset();
                }}
              >

                <div className="row g-4">

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Full Name
                    </label>

                    <input
                      type="text"
                      className="form-control form-control-lg bg-light"
                      placeholder=""
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className="form-control form-control-lg bg-light"
                      placeholder=""
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      className="form-control form-control-lg bg-light"
                      placeholder=""
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Select Service
                    </label>

                    <select
                      className="form-select form-select-lg bg-light"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Choose a service
                      </option>
                      <option>Web Development</option>
                      <option>Web Design</option>
                      <option>Digital Marketing</option>
                      <option>Other Services</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Subject
                    </label>

                    <input
                      type="text"
                      className="form-control form-control-lg bg-light"
                      placeholder="How can we help you?"
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Your Message
                    </label>

                    <textarea
                      className="form-control bg-light"
                      rows="5"
                      placeholder="Tell us about your project..."
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg w-100 py-3 shadow"
                    >
                      Send Message &nbsp; →
                    </button>
                  </div>

                </div>

              </form>

            </div>
          </div>

        </div>
      </section>

      {/* WHY CONTACT US */}
      <section className="bg-light py-5">
        <div className="container py-4">

          <div className="text-center mb-5">
            <span className="badge bg-primary-subtle text-primary px-3 py-2">
              OUR PROMISE
            </span>

            <h2 className="display-5 fw-bold mt-3">
              Why Work With Us?
            </h2>

            <p className="text-secondary">
              We make every interaction count.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="bg-white rounded-4 shadow-sm p-4 text-center h-100">
                <div className="display-3">⚡</div>
                <h4 className="fw-bold mt-3">
                  Quick Response
                </h4>
                <p className="text-secondary mb-0">
                  We value your time and aim to respond promptly.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-4 shadow-sm p-4 text-center h-100">
                <div className="display-3">💎</div>
                <h4 className="fw-bold mt-3">
                  Quality Service
                </h4>
                <p className="text-secondary mb-0">
                  We focus on quality and excellent customer experience.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-4 shadow-sm p-4 text-center h-100">
                <div className="display-3">🤝</div>
                <h4 className="fw-bold mt-3">
                  Friendly Team
                </h4>
                <p className="text-secondary mb-0">
                  We're always happy to discuss your ideas.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="container py-5">
        <div className="bg-dark text-white rounded-4 p-5 text-center shadow-lg">

          <h2 className="display-4 fw-bold">
            Your Next Big Idea Starts Here.
          </h2>

          <p className="lead text-white-50 mt-3">
            Don't wait for the perfect moment. Let's create it together.
          </p>

          <a
            href="mailto:info@mywebsite.com"
            className="btn btn-warning btn-lg px-5 mt-3"
          >
            Let's Talk →
          </a>

        </div>
      </section>

    </>
  );
}

export default Contact;
