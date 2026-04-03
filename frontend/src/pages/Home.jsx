import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import MentorSection from "../components/MentorSection";
import WhyChooseUs from "../components/WhyChooseUs";
import SimpleCarousel from "../components/SimpleCarousel";

const Home = () => {
  const handleSearchOpen = () => {
    console.log("Search opened");
  };

  return (
    <div className="home-page bg-light">
      <Navbar />
      <main>
        <div className="content-sections">
          {/* Carousel */}
          <SimpleCarousel />

          {/* Hero Section */}
          <HeroSection />

          {/* Mentors Section */}
          <MentorSection />

          {/* Why Choose Us */}
          <WhyChooseUs />

          {/* Call to Action */}
          <section
            className="py-5 text-center text-white"
            style={{
              background: "linear-gradient(135deg, #5AC5C8 0%, #04353D 100%)",
            }}
          >
            <div className="container">
              <h2 className="fw-bold mb-3">Ready to start learning?</h2>
              <p className="mb-4 fs-5">
                Join thousands of students already learning with{" "}
                <span className="fw-semibold text-warning">Connect-Mentor</span>.
              </p>
              <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                <Link
                  to="/signup"
                  className="btn btn-light btn-lg px-4 fw-semibold shadow-sm"
                  style={{ borderRadius: "10px" }}
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="btn btn-outline-light btn-lg px-4 fw-semibold"
                  style={{ borderRadius: "10px", borderColor: "white" }}
                >
                  Already have an account?
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
