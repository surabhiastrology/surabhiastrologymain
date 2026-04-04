import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer strip-top strip-position brown-strip">
      <div className="container">
        <div className="row">
          {/* Column A: Logo and About Content */}
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="footer-widget">
              <div className="footer-logo">
                <Link className="navbar-brand" to="/">
                  <img src="/src/assets/images/surbhi-logo.png" alt="Surabhi" />
                </Link>
              </div>
              <p>
                With over 35 years of experience and more than 1 lakh satisfied clients, 
                we are dedicated to providing exceptional services and guidance to help you 
                achieve your goals.
              </p>
              <div className="social-icons">
                <a href="https://www.facebook.com/surbhiastroworld" className="social-icon facebook"><i className="fab fa-facebook-f"></i></a>
                <a href="https://x.com/surbhiastrology" className="social-icon twitter"><i className="fab fa-twitter"></i></a>
                <a href="https://www.instagram.com/celebrity_astrologer_surbhi" className="social-icon instagram"><i className="fab fa-instagram"></i></a>
                <a href="https://www.linkedin.com/in/surbhi-gupta-a02237264" className="social-icon linkedin"><i className="fab fa-linkedin-in"></i></a>
                <a href="https://www.youtube.com/@SurbhiAGupta" className="social-icon youtube"><i className="fab fa-youtube"></i></a>
              </div>
            </div>
          </div>

          {/* Column B: Quick Links */}
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="footer-widget quick-links">
              <h5>Quick Links</h5>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/narendra-modi">Narendra Modi</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/gallery">Gallery</Link></li>
                <li><Link to="/predictions">Predictions</Link></li>
                <li><Link to="/awards ">Awards</Link></li>
                <li><Link to="/celebrities">Celebrity</Link></li>
              </ul>
            </div>
          </div>

          {/* Column C: Services */}
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="footer-widget">
              <h5>Services</h5>
              <ul>
                <li><Link to="/consultation">Surbhi Gupta Consultation</Link></li>
                <li><Link to="/kundli">Surbhi Kundli</Link></li>
                <li><Link to="/numerology-report">Numerology Report</Link></li>
                <li><Link to="/couple-kundli">Couple Match Making</Link></li>
                <li><Link to="/webinar">Kundli Pathshala Webinar</Link></li>
                <li><Link to="/gemstones">Buy Gemstones</Link></li>
                <li><Link to="/baby-report">Baby Name Report</Link></li>
              </ul>
            </div>
          </div>

          {/* Column D: Media */}
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="footer-widget">
              <h5>Other Services</h5>
              <ul>
                <li><Link to="/horoscopes">Horoscope</Link></li>
                <li><Link to="/numerology">Numerology</Link></li>
                <li><Link to="/signature">Signature</Link></li>
                <li><Link to="/vaastu">Vaastu Tips</Link></li>
                <li><Link to="/baby-name">Baby Name</Link></li>
                <li><Link to="/pyramid-therapy">Pyramid Therapy</Link></li>
              </ul>
            </div>
            <div className="surbhi-signature">
              <img src="/src/assets/images/surbhi-signature.png" alt="Surbhi Signature" className='img-fluid mt-4' />
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; Surabhi Astrology. All rights reserved. Designed & Developed by <i className="fas fa-heart"></i> by <Link to="https://truevalueinfosoft.com/">True Value Infosoft Pvt. Ltd.</Link></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
