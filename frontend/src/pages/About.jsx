import React from "react";

const About = () => {
  return (
    <div className="bg-light">

      {/* Hero Section */}
      <section
        className="py-5 text-white"
        style={{
          background: "linear-gradient(135deg, #04353D 0%, #5AC5C8 100%)",
        }}
      >
        <div className="container py-4">
          <div className="row align-items-center">

            {/* Left Content */}
            <div className="col-lg-7">
              <h1 className="fw-bold display-5">About Connect Mentor</h1>
              <p className="lead mt-3">
                Empowering learners. Guiding careers. Connecting students with trusted mentors.
              </p>

              <p className="mt-4 fs-5">
                At Connect Mentor, we bridge the gap between students and skilled professionals
                to create opportunities for learning, career growth, and long-term success.
              </p>

              <div className="d-flex gap-5 mt-4">
                <div>
                  <h3 className="fw-bold">20K+</h3>
                  <span className="text-white-50">Students</span>
                </div>
                <div>
                  <h3 className="fw-bold">8K+</h3>
                  <span className="text-white-50">Mentors</span>
                </div>
                <div>
                  <h3 className="fw-bold">100K+</h3>
                  <span className="text-white-50">Sessions Delivered</span>
                </div>
              </div>
            </div>

            {/* Right Side Logo */}
            <div className="col-lg-5 text-center mt-4 mt-lg-0">
              <img
                src="/images/connectLogo.png"
                alt="Connect Mentor Logo"
                className="img-fluid"
                style={{ width: "80%", filter: "brightness(0) invert(1)" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission | Vision | Values */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row g-4">

            {/* Mission */}
            <div className="col-md-4">
              <div className="p-4 bg-light rounded shadow-sm h-100 text-center">
                <div
                  className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "70px", height: "70px", background: "#5AC5C8" }}
                >
                  <i className="bi bi-bullseye fs-2 text-white"></i>
                </div>
                <h4 className="fw-bold">Our Mission</h4>
                <p className="text-muted mt-3">
                  To build a platform where every student gets personalized guidance,
                  helping them learn faster and achieve career clarity.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="col-md-4">
              <div className="p-4 bg-light rounded shadow-sm h-100 text-center">
                <div
                  className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "70px", height: "70px", background: "#04353D" }}
                >
                  <i className="bi bi-eye fs-2 text-white"></i>
                </div>
                <h4 className="fw-bold">Our Vision</h4>
                <p className="text-muted mt-3">
                  To become the largest mentor-student community providing reliable
                  advice and career growth support worldwide.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="col-md-4">
              <div className="p-4 bg-light rounded shadow-sm h-100 text-center">
                <div
                  className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "70px", height: "70px", background: "#FFC107" }}
                >
                  <i className="bi bi-heart fs-2 text-white"></i>
                </div>
                <h4 className="fw-bold">Our Values</h4>
                <ul className="mt-3 text-muted" style={{ listStyle: "none", padding: 0 }}>
                  <li>Trust & Authenticity</li>
                  <li>Quality Mentorship</li>
                  <li>Equal Learning Opportunities</li>
                  <li>Community Growth</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-5" style={{ background: "#F4FAFB" }}>
        <div className="container">
          <h2 className="fw-bold text-center">Our Story</h2>

          <p
            className="text-muted mt-3 mx-auto text-center"
            style={{ maxWidth: "850px", fontSize: "1.1rem" }}
          >
            Connect Mentor was created with one mission — to make career guidance accessible,
            authentic, and personalized. Students today face countless doubts, distractions,
            and misleading information. We built a platform where real mentors guide real students.
          </p>

          <p
            className="text-muted mt-3 mx-auto text-center"
            style={{ maxWidth: "850px", fontSize: "1.1rem" }}
          >
            What started as a small idea has grown into a platform trusted by thousands of learners.
          </p>

          <div className="row text-center mt-4 justify-content-center">
            <div className="col-6 col-lg-3 mb-3">
              <h3 className="fw-bold">2024</h3>
              <p className="text-muted">Founded</p>
            </div>

            <div className="col-6 col-lg-3 mb-3">
              <h3 className="fw-bold">20K+</h3>
              <p className="text-muted">Learners Empowered</p>
            </div>

            <div className="col-6 col-lg-3 mb-3">
              <h3 className="fw-bold">8000+</h3>
              <p className="text-muted">Mentors Joined</p>
            </div>

            <div className="col-6 col-lg-3 mb-3">
              <h3 className="fw-bold">100K+</h3>
              <p className="text-muted">Sessions Delivered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-5 bg-white">
        <div className="container text-center">
          <h2 className="fw-bold">Meet Our Team</h2>
          <p className="text-muted mb-4">The people behind Connect Mentor</p>

          <div className="row g-4">
            {[
              { name: "Ansh Choudhary", role: "Frontend Developer", color: "#6C63FF" },
              { name: "Arpita Srivastava", role: "UI/UX Designer", color: "#FFB703" },
              { name: "Vanshika Singhal", role: "Backend Developer", color: "#4CC9F0" },
              { name: "Ansh Dwivedi", role: "Project Manager", color: "#02C39A" }
            ].map((member, index) => (
              <div className="col-md-3" key={index}>
                <div className="p-4 bg-light rounded shadow-sm h-100">
                  
                  <div
                    className="rounded-circle mx-auto mb-3 d-flex justify-content-center align-items-center"
                    style={{
                      width: "80px",
                      height: "80px",
                      background: member.color,
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "1.5rem",
                    }}
                  >
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </div>

                  <h5 className="fw-bold">{member.name}</h5>
                  <p className="text-primary">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-5 text-center text-white"
        style={{
          background: "linear-gradient(135deg, #5AC5C8 0%, #04353D 100%)",
        }}
      >
        <h2 className="fw-bold">Ready to Begin Your Learning Journey?</h2>
        <p className="mt-2 fs-5">Join thousands of students already guided by expert mentors.</p>

        <button className="btn btn-light btn-lg px-4 mt-3 fw-semibold">
          Get Started Today
        </button>
      </section>
    </div>
  );
};

export default About;
