import React, { useEffect, useState } from "react";

const StudentRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
    const interval = setInterval(fetchRequests, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        "http://localhost:5000/api/requests/student",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();
      setRequests(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mt-4">
      <h3>My Mentor Requests</h3>

      {requests.length === 0 ? (
        <p>No requests sent yet</p>
      ) : (
        requests.map((r) => (
          <div key={r.id} className="card p-3 mb-2">
            <h5>{r.mentorName}</h5>
            <p>Status: 
              <strong className={
                r.status === "accepted"
                  ? "text-success"
                  : r.status === "rejected"
                  ? "text-danger"
                  : "text-warning"
              }>
                {" "}{r.status.toUpperCase()}
              </strong>
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default StudentRequests;