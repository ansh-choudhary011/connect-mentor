import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been sent! (Backend can be added later)");
  };

  return (
    <div
      className="py-5"
      style={{
        backgroundColor: "#E3E6E9",
        minHeight: "100vh"
      }}
    >
      <div className="container" style={{ maxWidth: "850px" }}>
        {/* Heading */}
        <h2 className="fw-bold text-center mb-3" style={{ color: "#04353D" }}>
          Contact Us
        </h2>

        <p className="text-center mb-4" style={{ color: "#04353D" }}>
          Have questions, suggestions, or need help?  
          We're here for you — reach out anytime!
        </p>

        {/* Contact Card */}
        <div
          className="card border-0 shadow p-4"
          style={{ borderRadius: "15px" }}
        >
          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold" style={{ color: "#04353D" }}>
                Your Name
              </label>
              <input
                type="text"
                className="form-control"
                style={{
                  borderColor: "#5AC5C8",
                  borderWidth: "2px",
                }}
                placeholder="Enter your name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label fw-semibold" style={{ color: "#04353D" }}>
                Email Address
              </label>
              <input
                type="email"
                className="form-control"
                style={{
                  borderColor: "#5AC5C8",
                  borderWidth: "2px",
                }}
                placeholder="Enter your email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Message */}
            <div className="mb-3">
              <label className="form-label fw-semibold" style={{ color: "#04353D" }}>
                Message
              </label>
              <textarea
                className="form-control"
                rows="5"
                style={{
                  borderColor: "#5AC5C8",
                  borderWidth: "2px",
                }}
                placeholder="Write your message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn w-100 py-2 fw-semibold"
              style={{
                backgroundColor: "#04353D",
                color: "white",
                borderRadius: "8px",
                fontSize: "1.1rem"
              }}
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="text-center mt-5">
          <h5 className="fw-bold" style={{ color: "#04353D" }}>
            Or reach out directly
          </h5>
          <p className="mb-1" style={{ color: "#04353D" }}>
            📩 support@connectmentor.com
          </p>
          <p style={{ color: "#04353D" }}>📞 +91 98765 43210</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
