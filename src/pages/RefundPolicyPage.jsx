import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const RefundPolicyPage = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-3">
        <div className="container">
          <div className="legal-hero-content text-center">
            <span className="legal-hero-label">Legal</span>
            <h1 className="legal-hero-title">Refund Policy</h1>
            <p className="legal-hero-sub">Understanding our refund and cancellation guidelines</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="legal-section">
        <div className="container">
          <div className="legal-content">
            <p className="legal-updated">Last Updated: March 27, 2026</p>

            <div className="legal-block">
              <h2>1. Overview</h2>
              <p>
                At Surabhi Astrology, we strive to provide the highest quality astrological guidance and services. This Refund Policy outlines the terms and conditions for refunds and cancellations across all our services.
              </p>
              <p>
                By purchasing any of our services, you acknowledge and agree to the terms mentioned below.
              </p>
            </div>

            <div className="legal-block">
              <h2>2. Consultation Services</h2>
              <h3>Call & Video Consultations</h3>
              <ul>
                <li><strong>Before Scheduling:</strong> A full refund is available if the cancellation request is made before a consultation slot is assigned.</li>
                <li><strong>After Scheduling:</strong> If a consultation slot has been assigned and you wish to cancel, the booking amount is non-refundable. However, you may request rescheduling at least 24 hours before the appointment.</li>
                <li><strong>No-Show:</strong> If you fail to attend the scheduled consultation without prior notice, no refund will be provided.</li>
              </ul>

              <h3>Face-to-Face Consultation</h3>
              <ul>
                <li>Face-to-face consultation fees are non-refundable once the booking is confirmed.</li>
                <li>Rescheduling is allowed with at least 48 hours' prior notice, subject to availability.</li>
              </ul>

              <h3>Same-Day Priority Consultation</h3>
              <ul>
                <li>Same-day priority consultation fees (including GST) are strictly non-refundable.</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>3. Kundli & Report Services</h2>
              <p>The following report-based services are governed by these refund terms:</p>
              <ul>
                <li>Surabhi Kundli (10-Year Prediction Report)</li>
                <li>Couple Kundli Match Making Report</li>
                <li>Name Analysis & Numerology Report</li>
                <li>Baby Report & Name Suggestion</li>
              </ul>

              <h3>Refund Conditions</h3>
              <ul>
                <li><strong>Before Report Preparation:</strong> If you request a cancellation before the report work has begun, a full refund will be processed.</li>
                <li><strong>After Report Delivery:</strong> Once the report has been prepared and delivered (via WhatsApp or Email), no refund will be provided as the service has been completed.</li>
                <li><strong>Incorrect Birth Details:</strong> If incorrect birth details are provided by the user, we are not responsible for inaccuracies in the report. No refund will be issued in such cases. However, we may offer to redo the report with corrected details at a nominal charge.</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>4. Gemstone Services</h2>
              <ul>
                <li>Gemstone orders are non-refundable once the stone has been selected and prepared based on your birth chart analysis.</li>
                <li>If the gemstone is damaged during delivery, a replacement will be provided upon verification.</li>
                <li>We do not accept returns for gemstones that have been worn or used.</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>5. Webinar Services</h2>
              <ul>
                <li><strong>Before the Webinar:</strong> A full refund is available if requested at least 48 hours before the scheduled webinar date.</li>
                <li><strong>After the Webinar:</strong> No refund will be provided once the webinar has been conducted.</li>
                <li><strong>Webinar Cancellation by Us:</strong> If we cancel the webinar for any reason, a full refund will be processed or you will be offered the next available session.</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>6. Refund Process</h2>
              <ul>
                <li>All eligible refunds will be processed within <strong>7–10 business days</strong> from the date of approval.</li>
                <li>Refunds will be credited to the original payment method used at the time of purchase.</li>
                <li>To request a refund, please contact us via WhatsApp or Email with your booking details.</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>7. Non-Refundable Circumstances</h2>
              <p>Refunds will not be provided in the following cases:</p>
              <ul>
                <li>Dissatisfaction with astrological predictions or consultation outcomes (as results may vary)</li>
                <li>Failure to attend a scheduled consultation without prior notice</li>
                <li>Reports already delivered via WhatsApp or Email</li>
                <li>Gemstones that have been worn or used</li>
                <li>Services where incorrect personal details were provided by the user</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>8. Disputes</h2>
              <p>
                If you believe you are entitled to a refund that has been denied, you may raise a dispute by contacting us directly. We will review your case within 5 business days and provide a final resolution.
              </p>
              <p>
                All disputes are subject to the jurisdiction of the courts in Jaipur, Rajasthan, India.
              </p>
            </div>

            <div className="legal-block">
              <h2>9. Contact Us</h2>
              <p>For any refund-related queries, please reach out to us:</p>
              <ul>
                <li><strong>Email:</strong> info@surabhiastrology.com</li>
                <li><strong>WhatsApp:</strong> <a href="https://wa.me/919251151330" target="_blank" rel="noopener noreferrer">Click here to message</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default RefundPolicyPage;
