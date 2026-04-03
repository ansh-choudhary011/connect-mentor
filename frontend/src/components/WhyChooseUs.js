import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const WhyChooseUs = () => {
  const features = [
    {
      title: "Learn to code at your own pace",
      description:
        "Our coding mentors tailor their approach to your unique goals and preferred learning style.",
      icon: "fas fa-clock",
      color: "#007bff",
    },
    {
      title: "Trust our vetted programming mentors",
      description:
        "Each mentor is handpicked and verified for both technical excellence and mentorship experience.",
      icon: "fas fa-shield-alt",
      color: "#28a745",
    },
    {
      title: "Schedule mentoring sessions with ease",
      description:
        "Book sessions at your convenience — flexible time slots, seamless rescheduling, and instant reminders.",
      icon: "fas fa-calendar-check",
      color: "#ffc107",
    },
  ];

  return (
    <section
      className="py-5"
      style={{
        background: "linear-gradient(180deg, #f9fbff 0%, #ffffff 100%)",
      }}
    >
      <div className="container text-center">
        <h2 className="fw-bold mb-4">
          Why hire a coding tutor on <span className="text-primary">Connect Mentor</span>?
        </h2>
        <p className="text-secondary mb-5 fs-5">
          Experience mentorship designed for learners who want real-world guidance,
          not just tutorials.
        </p>

        <div className="row g-4">
          {features.map((feature, index) => (
            <div className="col-md-4" key={index}>
              <div
                className="card border-0 shadow-sm h-100 p-4 rounded-4"
                style={{
                  transition: "transform 0.4s ease, box-shadow 0.4s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 5px 15px rgba(0,0,0,0.1)";
                }}
              >
                <div
                  className="d-flex justify-content-center align-items-center mb-3 mx-auto"
                  style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "50%",
                    backgroundColor: feature.color + "20",
                  }}
                >
                  <i
                    className={feature.icon}
                    style={{
                      fontSize: "30px",
                      color: feature.color,
                    }}
                  ></i>
                </div>

                <h5 className="fw-semibold text-dark mb-2">
                  {feature.title}
                </h5>
                <p className="text-muted">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
