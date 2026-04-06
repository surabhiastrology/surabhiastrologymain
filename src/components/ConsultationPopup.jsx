import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ConsultationPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="consult-popup-overlay" onClick={() => setShow(false)}>
      <div className="consult-popup" onClick={(e) => e.stopPropagation()}>
        <button className="consult-popup-close" onClick={() => setShow(false)}>
          <i className="fas fa-times"></i>
        </button>

        <div className="consult-popup-left"></div>

        <div className="consult-popup-right">
          <div className="consult-popup-icon">
            <i className="fas fa-om"></i>
          </div>

          <h3 className="consult-popup-title title-highlight">Seek Cosmic Guidance</h3>
          <p className="consult-popup-text">
            Experience personalized guidance on life, love, career, business, and finances with <strong>Surbhi A Gupta</strong>, a trusted expert with 35+ years of experience in Palmistry, Numerology, Signature Analysis, and Vaastu Shastra.
          </p>

          <div className="consult-popup-features">
            <div className="consult-popup-feature">
              <i className="fas fa-hand-sparkles"></i>
              <span>Palmistry</span>
            </div>
            <div className="consult-popup-feature">
              <i className="fas fa-sort-numeric-up"></i>
              <span>Numerology</span>
            </div>
            <div className="consult-popup-feature">
              <i className="fas fa-signature"></i>
              <span>Signature</span>
            </div>
            <div className="consult-popup-feature">
              <i className="fas fa-home"></i>
              <span>Vaastu</span>
            </div>
          </div>

          <Link
            to="/consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="consult-popup-btn"
          >
            Book Consultation Now
            <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ConsultationPopup;
