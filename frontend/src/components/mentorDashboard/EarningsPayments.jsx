import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// Earnings & Payments - Clean Mentor Dashboard Component
const EarningsPayments = ({
  earnings = { total: 0, pending: 0 },
  onRequestPayout,
}) => {
  const formatCurrency = (amount) => {
    return `₹${Number(amount).toLocaleString("en-IN")}`;
  };

  return (
    <div className="container my-4">
      <div
        className="p-4 rounded shadow-sm"
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e5e5e5",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <h2 style={{ color: "#04353D" }}>Earnings & Payments</h2>
        <p className="text-secondary mb-4">
          Overview of your earnings and payout requests.
        </p>

        <div className="row g-3">
          {/* Total Earnings Card */}
          <div className="col-md-6">
            <div
              className="p-3 rounded"
              style={{
                border: "1px solid #eee",
                backgroundColor: "#f9fdfd",
              }}
            >
              <div className="text-muted">Total Earned</div>
              <div
                className="fw-bold mt-1"
                style={{ fontSize: "24px", color: "#04353D" }}
              >
                {formatCurrency(earnings.total)}
              </div>
            </div>
          </div>

          {/* Pending Earnings Card */}
          <div className="col-md-6">
            <div
              className="p-3 rounded"
              style={{
                border: "1px solid #eee",
                backgroundColor: "#fffaf5",
              }}
            >
              <div className="text-muted">Pending Payout</div>
              <div
                className="fw-bold mt-1"
                style={{ fontSize: "24px", color: "#5AC5C8" }}
              >
                {formatCurrency(earnings.pending)}
              </div>
            </div>
          </div>
        </div>

        {/* Payout Button */}
        <div className="mt-4 d-flex justify-content-end">
          <button
            className="btn"
            style={{
              backgroundColor: "#04353D",
              color: "#ffffff",
              padding: "8px 18px",
              borderRadius: "8px",
              fontWeight: 500,
            }}
            onClick={() => onRequestPayout && onRequestPayout()}
          >
            Request Payout
          </button>
        </div>
      </div>
    </div>
  );
};

export default EarningsPayments;
