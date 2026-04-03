import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const MentorSection = () => {
  return (
    <section
      className="py-5"
      style={{
        background: "linear-gradient(135deg, #f0f7ff 0%, #ffffff 100%)",
      }}
    >
      <div className="container py-4">
        <div className="row align-items-center g-5 flex-lg-row-reverse">
          
          {/* Text Section */}
          <div className="col-lg-6">
            <div className="ps-lg-4">
              <h2 className="fw-bold text-dark mb-3">
                Get Help from Experienced Software Developers
              </h2>
              <p className="lead text-secondary mb-4">
                Learn faster with one-on-one sessions designed around your
                project. Debug, plan, and grow with mentors who’ve been there.
              </p>

              <div className="mb-4">
                <div className="d-flex align-items-start gap-3 mb-3">
                  <span className="fs-3">🐛</span>
                  <div>
                    <h5 className="fw-semibold text-dark mb-1">
                      Debug Together
                    </h5>
                    <p className="text-muted mb-0">
                      Solve complex bugs efficiently with mentor guidance.
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3 mb-3">
                  <span className="fs-3">👨‍🏫</span>
                  <div>
                    <h5 className="fw-semibold text-dark mb-1">
                      Personalized Mentorship
                    </h5>
                    <p className="text-muted mb-0">
                      Get dedicated sessions tailored to your skill goals.
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <span className="fs-3">💡</span>
                  <div>
                    <h5 className="fw-semibold text-dark mb-1">
                      Practical Guidance
                    </h5>
                    <p className="text-muted mb-0">
                      Apply real-world problem-solving directly to your project.
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/signup"
                className="btn btn-primary btn-lg px-5 rounded-pill shadow-sm"
              >
                Find Your Mentor
              </Link>
            </div>
          </div>

          {/* Image Section */}
          <div className="col-lg-6 text-center">
            <div
              className="position-relative mx-auto shadow-lg rounded-4 overflow-hidden"
              style={{
                height: "430px",
                width: "100%",
                maxWidth: "520px",
                transform: "perspective(900px) rotateY(-2deg)",
                transition: "transform 0.6s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform =
                  "perspective(900px) rotateY(2deg) scale(1.03)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform =
                  "perspective(900px) rotateY(-2deg) scale(1)")
              }
            >
              <img
                src="/images/mentor_section_img.avif"
                alt="Mentor guiding student in a session"
                className="w-100 h-100 img-fluid"
                style={{
                  objectFit: "cover",
                }}
              />
              <div
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.3) 100%)",
                }}
              ></div>
            </div>

            <p className="mt-4 text-muted small">
              Real mentors. Real code. Real improvement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MentorSection;
