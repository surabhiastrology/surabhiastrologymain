import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactSection from '../components/ContactSection';

const ContactPage = () => {
  return (
    <>
      <Header />
      
      {/* Hero Section - Copied from AboutPage */}
      <section className="hero-section about-hero strip-bottom strip-position white-strip">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5"></div>
            <div className="col-lg-7">
              <div className='hero-section-content'>
              <h1><span>Hi, I'm</span>Surbhi Gupta</h1>
              <h3>Get in Touch with Me</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Social Section - Copied from HomePage */}
      <ContactSection />
      <section className="contact-map-section">
          <div className="map-responsive">
            <iframe
              title="Surabhi Astrology Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4377.69597314914!2d75.80315277609424!3d26.91153706013974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db585414fe401%3A0xcce2a15678b3508e!2sCelebrity%20Astrologer%20Surbhi%20Gupta!5e1!3m2!1sen!2sin!4v1773126786132!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default ContactPage;
