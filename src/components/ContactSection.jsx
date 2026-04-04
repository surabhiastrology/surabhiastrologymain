import React from 'react';

const ContactSection = () => {
  
  return (
    <section className="contact-social-section">
        <div className="container">
          <div className="text-center mb-4 mb-sm-5">
            <h2 className="section-title">Get in Touch</h2>
            <p className="section-subtitle">Connect with us for astrological guidance</p>
          </div>

          <div className="row">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="contact-column">
                <h3 className="column-title">Contact Information</h3>
                <div className="contact-items">
                  <div className="contact-item">
                    <div className="contact-icon">
                      <i className="fas fa-phone"></i>
                    </div>
                    <div className="contact-details">
                      <h4>Call Us</h4>
                      <p><a href="tel:+919251151330" target="_blank" rel="noopener noreferrer">+91 9251151330</a></p>
                      <small>Mon-Sat: 9AM-8PM</small>
                    </div>
                  </div>

                  <div className="contact-item">
                    <div className="contact-icon">
                      <i className="fas fa-envelope"></i>
                    </div>
                    <div className="contact-details">
                      <h4>Email Us</h4>
                      <p><a href="mailto:info@surabhiastrology.com" target="_blank" rel="noopener noreferrer">info@surabhiastrology.com</a></p>
                      <small>24/7 Support</small>
                    </div>
                  </div>

                  <div className="contact-item mb-0">
                    <div className="contact-icon">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div className="contact-details">
                      <h4>Visit Us</h4>
                      <p><a href="https://maps.app.goo.gl/PSTQ3NwnQdMCcg7B6" target="_blank" rel="noopener noreferrer">405, Nakshatra Apartments, Lajpat Marg, C-Scheme, Jaipur -302001, Rajasthan</a></p>
                      <small>By Appointment Only</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="social-column">
                <h3 className="column-title">Follow Us</h3>
                <p className="column-subtitle">Stay updated with daily astrology insights</p>

                <div className="social-grid-2col">
                  <a href="https://www.facebook.com/surbhiastroworld" target="_blank" rel="noopener noreferrer" className="social-card-2col facebook">
                    <div className="social-icon-2col">
                      <i className="fab fa-facebook-f"></i>
                    </div>
                    <div className="social-info">
                      <span>Facebook</span>
                      <small>Follow for updates</small>
                    </div>
                  </a>

                  <a href="https://www.instagram.com/celebrity_astrologer_surbhi" target="_blank" rel="noopener noreferrer" className="social-card-2col instagram">
                    <div className="social-icon-2col">
                      <i className="fab fa-instagram"></i>
                    </div>
                    <div className="social-info">
                      <span>Instagram</span>
                      <small>Daily insights</small>
                    </div>
                  </a>

                  <a href="https://www.youtube.com/@SurbhiAGupta" target="_blank" rel="noopener noreferrer" className="social-card-2col youtube">
                    <div className="social-icon-2col">
                      <i className="fab fa-youtube"></i>
                    </div>
                    <div className="social-info">
                      <span>YouTube</span>
                      <small>Video content</small>
                    </div>
                  </a>

                  <a href="https://x.com/surbhiastrology" target="_blank" rel="noopener noreferrer" className="social-card-2col twitter">
                    <div className="social-icon-2col">
                      <i className="fab fa-twitter"></i>
                    </div>
                    <div className="social-info">
                      <span>Twitter</span>
                      <small>Quick tips</small>
                    </div>
                  </a>
                </div>
                <div className="whatsapp-direct mt-4">
                  <a
                    href="https://wa.me/919251151330"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-direct-button"
                  >
                    <i className="fab fa-whatsapp"></i>
                    <span>Start WhatsApp Chat</span>
                    <i className="fas fa-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
};

export default ContactSection;
