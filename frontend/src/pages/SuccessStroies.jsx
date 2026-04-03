import React from "react";

const SuccessStories = () => {
  const testimonials = [
    {
      name: "Parvesh Kumar",
      role: "Engineering Student",
      feedback:
        "ConnectMentor helped me build clarity and confidence. My mentor guided me at every step, and I secured my first internship successfully.",
    },
    {
      name: "Rahul Chahar",
      role: "BCA Graduate",
      feedback:
        "The personalized mentorship changed my entire career direction. I improved my technical skills and understood what path suits me best.",
    },
    {
      name: "Deepak Chahar",
      role: "Final-Year Student",
      feedback:
        "Mock interviews, resume reviews, and career guidance prepared me better than traditional coaching. I feel industry-ready now.",
    },
  ];

  // Function to get initials
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div style={{ backgroundColor: "#E3E6E9", minHeight: "100vh" }}>

      {/* HERO SECTION */}
      <section
        className="py-5 text-white text-center"
        style={{
          background: "linear-gradient(135deg, #04353D 0%, #5AC5C8 100%)",
          paddingTop: "80px",
          paddingBottom: "80px",
        }}
      >
        <h1 className="fw-bold display-5">Success Stories</h1>
        <p className="mt-3 fs-5" style={{ maxWidth: "700px", margin: "0 auto" }}>
          Real stories from students who achieved clarity, confidence, and
          career growth with the help of dedicated mentors.
        </p>
      </section>

      {/* TESTIMONIALS GRID */}
      <div className="container py-5">
        <div className="row g-4">
          {testimonials.map((t, index) => (
            <div key={index} className="col-md-4 d-flex">
              <div
                className="card shadow-lg border-0 p-4 text-center"
                style={{
                  backgroundColor: "white",
                  borderRadius: "15px",
                  flex: 1,
                }}
              >
                {/* INITIALS CIRCLE */}
                <div
                  className="mx-auto mb-3 d-flex align-items-center justify-content-center"
                  style={{
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    backgroundColor: "#5AC5C8",
                    color: "white",
                    fontSize: "35px",
                    fontWeight: "700",
                    border: "2px solid #04353D",
                  }}
                >
                  {getInitials(t.name)}
                </div>

                <h5 className="fw-bold" style={{ color: "#04353D" }}>
                  {t.name}
                </h5>
                <p className="text-muted mb-3">{t.role}</p>

                <p
                  style={{
                    color: "#04353D",
                    fontSize: "0.95rem",
                    lineHeight: "1.6",
                  }}
                >
                  “{t.feedback}”
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM CTA */}
      <section
        className="py-5 text-center text-white"
        style={{
          background: "linear-gradient(135deg, #5AC5C8 0%, #04353D 100%)",
          paddingTop: "70px",
          paddingBottom: "70px",
        }}
      >
        <h2 className="fw-bold display-6">Start Your Success Story Today</h2>

        <p className="fs-5 mt-3" style={{ maxWidth: "650px", margin: "0 auto" }}>
          Join thousands of students who transformed their careers with guidance
          from experienced mentors.
        </p>

        <button
          className="btn btn-light btn-lg fw-semibold px-4 mt-4"
          style={{ borderRadius: "8px" }}
        >
          Join Now
        </button>
      </section>
    </div>
  );
};

export default SuccessStories;
