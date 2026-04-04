import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const TermsPage = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-3">
        <div className="container">
          <div className="legal-hero-content text-center">
            <span className="legal-hero-label">Legal</span>
            <h1 className="legal-hero-title">Terms & Conditions</h1>
            <p className="legal-hero-sub">Please read these terms carefully before using our services</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="legal-section">
        <div className="container">
          <div className="legal-content">
            <p className="legal-updated">Last Updated: March 27, 2026</p>

            <div className="legal-block">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing and using the services provided by Surabhi Astrology ("we", "our", "us"), operated by Surbhi A Gupta, you agree to comply with and be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our services.
              </p>
            </div>

            <div className="legal-block">
              <h2>2. Services Offered</h2>
              <p>We provide the following astrological and spiritual services:</p>
              <ul>
                <li>Personal Consultation (Call, Video, and Face-to-Face)</li>
                <li>Surabhi Kundli Prediction Reports</li>
                <li>Couple Kundli Match Making Reports</li>
                <li>Name Analysis & Numerology Reports</li>
                <li>Baby Name & Report Services</li>
                <li>Gemstone Recommendations</li>
                <li>Kundli Wisdom Webinar</li>
                <li>Palmistry, Signature Analysis, and Vaastu Consultation</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>3. Nature of Services</h2>
              <p>
                Our services are based on Vedic Astrology, Numerology, and related spiritual sciences. These services are intended for guidance and informational purposes only. They should not be considered as a substitute for professional medical, legal, financial, or psychological advice.
              </p>
              <p>
                We do not guarantee specific outcomes or results from any consultation, report, or remedy. The effectiveness of astrological guidance may vary from person to person.
              </p>
            </div>

            <div className="legal-block">
              <h2>4. Booking & Appointment</h2>
              <ul>
                <li>All consultations are available by appointment only.</li>
                <li>Once a booking is confirmed, your session will typically be scheduled within 7–10 days.</li>
                <li>In rare cases, if a schedule change is required, you will be given the closest available slot.</li>
                <li>Consultation slots are non-transferable to another person.</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>5. Payment Terms</h2>
              <ul>
                <li>All prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes unless stated otherwise.</li>
                <li>Payment must be completed before the consultation or report delivery.</li>
                <li>We accept payments through secure third-party payment gateways.</li>
                <li>Same-Day Priority Consultations include additional charges as mentioned on the service page.</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>6. Confidentiality</h2>
              <p>
                All personal information and consultation details shared with us are treated as strictly confidential. We will not share your information with any third party without your explicit consent, except as required by law.
              </p>
            </div>

            <div className="legal-block">
              <h2>7. Intellectual Property</h2>
              <p>
                All content on this website, including text, images, logos, graphics, reports, and designs, is the intellectual property of Surabhi Astrology. Unauthorized reproduction, distribution, or use of any content without written permission is strictly prohibited.
              </p>
            </div>

            <div className="legal-block">
              <h2>8. User Responsibilities</h2>
              <ul>
                <li>You must provide accurate birth details (name, date, time, and place of birth) for consultations and reports.</li>
                <li>You agree not to misuse, record, or redistribute consultation content without permission.</li>
                <li>You acknowledge that astrological services are based on interpretations and are not exact predictions.</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>9. Limitation of Liability</h2>
              <p>
                Surabhi Astrology and Surbhi A Gupta shall not be held liable for any direct, indirect, incidental, or consequential damages arising from the use of our services. Our liability is limited to the amount paid for the specific service in question.
              </p>
            </div>

            <div className="legal-block">
              <h2>10. Cancellation & Rescheduling</h2>
              <ul>
                <li>Rescheduling requests must be made at least 24 hours before the scheduled consultation.</li>
                <li>No-shows without prior notice may result in forfeiture of the consultation fee.</li>
                <li>For cancellation and refund details, please refer to our <a href="/refund-policy">Refund Policy</a>.</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>11. Governing Law</h2>
              <p>
                These Terms & Conditions are governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Jaipur, Rajasthan.
              </p>
            </div>

            <div className="legal-block">
              <h2>12. Changes to Terms</h2>
              <p>
                We reserve the right to modify these Terms & Conditions at any time. Updated terms will be posted on this page. Continued use of our services after changes constitutes your acceptance of the revised terms.
              </p>
            </div>

            <div className="legal-block">
              <h2>13. Contact Us</h2>
              <p>If you have any questions about these Terms & Conditions, please contact us:</p>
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

export default TermsPage;
