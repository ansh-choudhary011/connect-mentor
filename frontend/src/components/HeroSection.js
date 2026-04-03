import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const HeroSection = () => {
  return (
    <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
      <div className="container py-4">
        <div className="row align-items-center">
          
          {/* Text Section */}
          <div className="col-md-6 mb-4 mb-md-0">
            <h1 className="display-5 fw-bold text-dark mb-3">
              Connect with mentors for project guidance and live code help
            </h1>
            <p className="lead text-muted mb-4">
              Get 1:1 support from experienced developers — troubleshoot code, review projects, and learn best practices.
            </p>
            <Link to="/signup" className="btn btn-primary btn-lg px-4 rounded-pill shadow-sm">
              Get Started Free
            </Link>
          </div>

          {/* Image Section */}
          <div className="col-md-6 text-center">
            <img
              src="/images/hero_section_img.avif"
              alt="Developer coding session"
              className="img-fluid rounded-4 shadow"
              style={{
                maxHeight: '420px',
                objectFit: 'cover',
                width: '100%',
              }}
            />
          </div>
        </div>

        {/* Bottom Features Section */}
        <div className="mt-5 text-center">
          <h2 className="fw-semibold mb-2">Quickly connect with senior developers</h2>
          <p className="text-muted mb-4">
            Expert help for debugging, code review, and guided project work
          </p>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 py-4">
                <div className="card-body">
                  <div className="display-6 mb-3">⚡</div>
                  <h5 className="fw-bold">Instant Connection</h5>
                  <p className="text-muted">Get help within minutes, not days</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 py-4">
                <div className="card-body">
                  <div className="display-6 mb-3">👨‍💻</div>
                  <h5 className="fw-bold">Expert Developers</h5>
                  <p className="text-muted">Learn from experienced mentors</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 py-4">
                <div className="card-body">
                  <div className="display-6 mb-3">🎯</div>
                  <h5 className="fw-bold">Project Guidance</h5>
                  <p className="text-muted">Build better with expert advice</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
