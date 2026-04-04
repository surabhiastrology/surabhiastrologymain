import React from 'react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import ServicesSection from '../components/ServicesSection';
import OtherServicesSection from '../components/OtherServices';

const ServicesPage = () => {
  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="hero-section about-hero hero-section-1 strip-bottom strip-position white-strip">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5"></div>
            <div className="col-lg-7">
              <div className='hero-section-content'>
                <h1><span>Our</span>Services</h1>
                <h3>Discover your path to enlightenment</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Intro Section */}
      <section className="services-intro-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="intro-content">
                <div className="section-badge mb-3">
                  <span className="badge-text">DISCOVER YOUR DESTINY</span>
                </div>
                <h2 className="display-4 fw-bold mb-4">
                  <span className="text-gradient">Cosmic Guidance</span> for Modern Life
                </h2>
                <p className="lead mb-4">
                  Unlock the mysteries of your journey with our premium astrological services, where ancient wisdom meets contemporary insight.
                </p>
                <div className="intro-features">
                  <div className="feature-item">
                    <i className="fas fa-check-circle"></i>
                    <span>Personalized cosmic analysis</span>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-check-circle"></i>
                    <span>Expert guidance from Surbhi Gupta</span>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-check-circle"></i>
                    <span>Transformative spiritual insights</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="intro-visual">
                <div className="wisdom-cards">
                  <div className="wisdom-card ancient-wisdom">
                    <div className="wisdom-icon">
                      <i className="fas fa-moon"></i>
                    </div>
                    <div className="wisdom-content">
                      <h4>Ancient Wisdom</h4>
                      <p>35+ years of mastering the celestial arts</p>
                    </div>
                  </div>
                  <div className="wisdom-card modern-solutions">
                    <div className="wisdom-icon">
                      <i className="fas fa-star"></i>
                    </div>
                    <div className="wisdom-content">
                      <h4>Modern Solutions</h4>
                      <p>Practical guidance for today's challenges</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section Component */}
      <ServicesSection />

      {/* Other Services Section */}
      <OtherServicesSection />

      {/* Why Choose Us Section */}
      <section className="why-choose-section strip-top strip-position brown-strip">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <div className="section-badge mb-3">
                <span className="badge-text">WHY TRUST US</span>
              </div>
              <h2 className="display-4 fw-bold mb-2 head-title">
                The <span className="text-gradient">Celestial Difference</span>
              </h2>
              <p className="lead">
                Experience the perfect blend of ancient astrological wisdom and modern life coaching
              </p>
            </div>
          </div>
          <div className="row g-4 justify-content-center">
            <div className="col-lg-4 col-md-6">
              <div className="premium-feature-card">
                <div className="feature-number">01</div>
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">
                    <i className="fas fa-crown"></i>
                  </div>
                </div>
                <h4>Expert Mastery</h4>
                <p>35+ years of dedicated practice in Vedic astrology, numerology, and vastu shastra with proven accuracy</p>
                <div className="feature-accent"></div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="premium-feature-card">
                <div className="feature-number">02</div>
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">
                    <i className="fas fa-heart"></i>
                  </div>
                </div>
                <h4>Personalized Care</h4>
                <p>Every consultation is uniquely designed around your birth chart and life situation to provide the most accurate and impactful insights</p>
                <div className="feature-accent"></div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="premium-feature-card">
                <div className="feature-number">03</div>
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">
                    <i className="fas fa-shield-alt"></i>
                  </div>
                </div>
                <h4>Proven Trust</h4>
                <p>Serving 100,000+ happy clients across the globe, including renowned personalities and industry leaders.</p>
                <div className="feature-accent"></div>
              </div>
            </div>
          </div>
          
          <div className="row mt-5">
            <div className="col-lg-12">
              <div className="trust-banner">
                <div className="trust-content">
                  <div className="trust-stats">
                    <div className="stat-item">
                      <span className="stat-number">35+</span>
                      <span className="stat-label">Years Experience</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                      <span className="stat-number">100K+</span>
                      <span className="stat-label">Happy Clients</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                      <span className="stat-number">15+</span>
                      <span className="stat-label">Services</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ServicesPage;
