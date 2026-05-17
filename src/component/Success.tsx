import React from "react";
import { useLocation } from "react-router-dom";
import "../App.css";

const Success: React.FC = () => {
  const location = useLocation();
  const user = location.state as {
    name: string;
    email: string;
    comment: string;
  } | null;

  if (!user) {
    return (
      <div className="success-container">
        <div className="success-card">
          <h1>Error</h1>
          <p>No data received. Please go back and submit the form.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-header">
          <h1>Thank You!</h1>
          <p>
            Your message has been sent successfully. We'll get back to you
            within 24 hours.
          </p>
        </div>
        <div className="success-details">
          <div className="detail-item">
            <span className="detail-label">Name:</span>
            <span className="detail-value">{user.name}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{user.email}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Message:</span>
            <span className="detail-value">{user.comment}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
