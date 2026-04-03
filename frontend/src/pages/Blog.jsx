import React from "react";

const Blog = () => {
  const blogs = [
    {
      title: "How To Choose The Right Mentor For Your Career",
      image: "/blog/blog_img2.avif",
      desc: "Finding the perfect mentor can change your career path forever. Here’s how to make the right choice.",
    },
    {
      title: "Top 5 Skills Students Must Learn in 2025",
      image: "/blog/blog_img3.png",
      desc: "From AI to communication, these skills define the future. Learn what to master next.",
    },
    {
      title: "Why Personalized Learning Will Replace Traditional Coaching",
      image: "/blog/blog_img4.avif",
      desc: "One-on-one mentorship gives 10x better outcomes than classroom teaching. Here's why.",
    },
    {
      title: "How Mentors Help You Build Confidence & Clarity",
      image: "/blog/blog_img5.avif",
      desc: "Confidence comes from guidance. Understand why mentor support is more important than ever.",
    },
    {
      title: "Students vs. Distractions — How To Stay Focused",
      image: "/blog/blog_img6.avif",
      desc: "In the digital age, distractions are everywhere. These strategies will help you stay on track.",
    },
    {
      title: "How To Prepare for Your First Internship",
      image: "/blog/blog_img7.avif",
      desc: "Crack your first internship with these proven tips and preparation frameworks.",
    },
  ];

  return (
    <div className="bg-light">

      {/* FEATURED BLOG */}
      <section
        className="py-5 text-white"
        style={{
          background: "linear-gradient(135deg, #04353D 0%, #5AC5C8 100%)",
        }}
      >
        <div className="container py-3">
          <div className="row align-items-center">

            {/* LEFT SIDE TEXT */}
            <div className="col-lg-6">
              <h1 className="fw-bold display-5">Featured Blog</h1>
              <p className="lead mt-3">
                Discover insights, guidance, and powerful tips from mentors & experts.
              </p>
              <p className="fs-5 mt-3">
                Learn how mentorship can transform your career journey, boost your clarity,
                and open real opportunities.
              </p>

              <button className="btn btn-light btn-lg fw-semibold mt-3">
                Read Featured Article
              </button>
            </div>

            {/* RIGHT SIDE IMAGE */}
            <div className="col-lg-6 text-center mt-4 mt-lg-0">
              <img
                src="/blog/blog_img1.avif"
                alt="Featured Blog"
                className="img-fluid rounded shadow"
                style={{
                  border: "4px solid rgba(255,255,255,0.4)",
                  maxHeight: "350px",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* BLOG GRID */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Latest Articles</h2>

          <div className="row g-4">
            {blogs.map((blog, index) => (
              <div className="col-md-4" key={index}>
                <div className="card border-0 shadow h-100">
                  <img
                    src={blog.image}
                    className="card-img-top"
                    alt={blog.title}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5 className="fw-bold">{blog.title}</h5>
                    <p className="text-muted mt-2">{blog.desc}</p>
                    <button className="btn btn-outline-primary mt-2">
                      Read More →
                    </button>
                  </div>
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
        <h2 className="fw-bold">Want More Guidance?</h2>
        <p className="fs-5">Join our mentorship community and explore deeper insights.</p>

        <button className="btn btn-light btn-lg px-4 mt-3 fw-semibold">
          Join Now
        </button>
      </section>
    </div>
  );
};

export default Blog;
