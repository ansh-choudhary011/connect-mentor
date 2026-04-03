import React, { useEffect, useState } from "react";
import { Star, MessageSquare, User } from "lucide-react";

const FeedbackPanel = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/feedback", {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });
        if (!res.ok) return setFeedbacks([]);
        const data = await res.json();
        setFeedbacks(data.map((f) => ({ id: f._id, mentor: f.mentor, feedback: f.feedback, rating: f.rating, date: f.date })));
      } catch (err) {
        setFeedbacks([]);
      }
    };
    fetchFeedback();
  }, []);

  return (
    <div className="container bg-[#E3E6E9] rounded-4 p-4 my-4">
      <h2 className="text-[#04353D] fw-bold mb-4">Mentor Feedback ⭐</h2>

      <div className="row g-4">
        {feedbacks.map((item) => (
          <div key={item.id} className="col-md-6">
            <div className="card h-100 border-0 shadow-sm rounded-4">
              <div className="card-body">
                <div className="d-flex align-items-center mb-2">
                  <User className="text-[#5AC5C8] me-2" size={20} />
                  <h5 className="card-title fw-semibold mb-0 text-[#04353D]">
                    {item.mentor}
                  </h5>
                </div>

                <p className="card-text text-[#04353D] opacity-75 mb-2 small">
                  {item.date}
                </p>

                <p className="card-text text-[#04353D] mb-3">
                  <MessageSquare size={16} className="me-2 text-[#5AC5C8]" />
                  {item.feedback}
                </p>

                <div className="d-flex align-items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={`me-1 ${
                        i < item.rating ? "text-warning" : "text-muted"
                      }`}
                      fill={i < item.rating ? "#ffc107" : "none"}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {feedbacks.length === 0 && (
          <p className="text-center text-[#04353D] py-3">
            No feedback available yet.
          </p>
        )}
      </div>
    </div>
  );
};

export default FeedbackPanel;
