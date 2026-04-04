import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PrivacyPolicyPage = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-3">
        <div className="container">
          <div className="legal-hero-content text-center">
            <span className="legal-hero-label">Legal</span>
            <h1 className="legal-hero-title">Privacy Policy</h1>
            <p className="legal-hero-sub">Your privacy matters to us</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="legal-section">
        <div className="container">
          <div className="legal-content">
            <p className="legal-updated">Last Updated: March 27, 2026</p>

            <div className="legal-block">
              <h2>1. Introduction</h2>
              <p>
                Welcome to Surabhi Astrology ("we", "our", "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
              </p>
              <p>
                By using our website and services, you agree to the collection and use of information in accordance with this policy.
              </p>
            </div>

            <div className="legal-block">
              <h2>2. Information We Collect</h2>
              <p>We may collect the following types of personal information:</p>
              <ul>
                <li><strong>Personal Details:</strong> Full name, date of birth, time of birth, place of birth</li>
                <li><strong>Contact Information:</strong> Email address, phone number, WhatsApp number</li>
                <li><strong>Payment Information:</strong> Payment details processed through secure third-party payment gateways</li>
                <li><strong>Consultation Data:</strong> Information shared during consultations including palm images, signatures, and horoscope details</li>
                <li><strong>Usage Data:</strong> Browser type, IP address, pages visited, and time spent on our website</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>3. How We Use Your Information</h2>
              <p>We use the information we collect for the following purposes:</p>
              <ul>
                <li>To provide personalized astrology, numerology, and consultation services</li>
                <li>To prepare Kundli reports, name analysis, and prediction reports</li>
                <li>To communicate with you regarding appointments, reports, and services</li>
                <li>To process payments and send invoices</li>
                <li>To improve our website and services</li>
                <li>To send promotional content and updates (only with your consent)</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>4. Data Security</h2>
              <p>
                We implement appropriate technical and organizational security measures to protect your personal information. All consultation data is treated as strictly confidential. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div className="legal-block">
              <h2>5. Data Sharing</h2>
              <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
              <ul>
                <li>With your explicit consent</li>
                <li>To comply with legal obligations or court orders</li>
                <li>With trusted service providers who assist in operating our website and services (e.g., payment processors)</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>6. Cookies</h2>
              <p>
                Our website may use cookies to enhance your browsing experience. Cookies are small files stored on your device that help us understand how you interact with our website. You can choose to disable cookies through your browser settings, though some features may not function properly.
              </p>
            </div>

            <div className="legal-block">
              <h2>7. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites (e.g., WhatsApp, YouTube, social media). We are not responsible for the privacy practices or content of these external sites. We encourage you to read their privacy policies before sharing any information.
              </p>
            </div>

            <div className="legal-block">
              <h2>8. Your Rights</h2>
              <p>You have the right to:</p>
              <ul>
                <li>Access the personal data we hold about you</li>
                <li>Request correction of any inaccurate information</li>
                <li>Request deletion of your personal data</li>
                <li>Withdraw consent for marketing communications at any time</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>9. Children's Privacy</h2>
              <p>
                Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us immediately.
              </p>
            </div>

            <div className="legal-block">
              <h2>10. Changes to This Policy</h2>
              <p>
                We reserve the right to update this Privacy Policy at any time. Changes will be posted on this page with an updated "Last Updated" date. We encourage you to review this policy periodically.
              </p>
            </div>

            <div className="legal-block">
              <h2>11. Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us:</p>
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

export default PrivacyPolicyPage;
