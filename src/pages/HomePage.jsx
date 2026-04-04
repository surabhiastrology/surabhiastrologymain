import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ServicesSection from '../components/ServicesSection';
import ContactSection from '../components/ContactSection';
import OtherServicesSection from '../components/OtherServices';
import FaqSection from '../components/FaqSection';
import TestimonialsSection from '../components/TestimonialsSection';
import PodcastSection from '../components/PodcastSection';
import ConsultationPopup from '../components/ConsultationPopup';
import CelebritySlider from '../components/CelebritySlider';
import ZodiacSlider from '../components/ZodiacSlider';

const HomePage = () => {
  const [experienceCount, setExperienceCount] = useState(0);
  const [clientCount, setClientCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const countdownRef = useRef(null);

  useEffect(() => {
    const experienceTarget = 35;
    const clientTarget = 100000;
    const duration = 2000;
    const steps = 50;
    const stepDuration = duration / steps;

    const startCountdown = () => {
      if (hasAnimated) return;

      let experienceStep = 0;
      let clientStep = 0;

      const counter = setInterval(() => {
        experienceStep++;
        clientStep++;

        setExperienceCount(Math.floor((experienceTarget / steps) * experienceStep));
        setClientCount(Math.floor((clientTarget / steps) * clientStep));

        if (experienceStep >= steps && clientStep >= steps) {
          clearInterval(counter);
          setHasAnimated(true);
        }
      }, stepDuration);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            startCountdown();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (countdownRef.current) {
      observer.observe(countdownRef.current);
    }

    return () => {
      if (countdownRef.current) {
        observer.unobserve(countdownRef.current);
      }
    };
  }, [hasAnimated]);


  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className='hero-section-content'>
                <h1 className='sr-init sr-visible'>Unleash Your <br /> Star with</h1>
                <h3 className='subheading sr-init sr-visible'>Surbhi A Gupta</h3>
                <p className="lead mb-4">
                  A trusted astrologer with 35 years of experience, using the wisdom of the stars to guide people toward clarity, balance, and purpose.
                </p>
              </div>
            </div>
            <div className="col-lg-6">

            </div>
          </div>
        </div>
      </section>

      {/* video Section */}
      <section className='video-section strip-bottom strip-position brown-strip'>
        {/* Zodiac Sign Swiper Slider */}
        <ZodiacSlider />

        {/* Video Content */}
        <div className="video-content-outer">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-lg-0">
              <div className="video-content">
                <h2 className="head-title sr-init sr-visible">Discover Your Cosmic Journey</h2>
                <p className="video-subtitle sr-init sr-visible">Ancient Wisdom for Modern Life</p>
                <p className="video-description sr-init sr-visible">
                  Join Surabhi A Gupta as she shares profound insights into astrology,
                  helping you understand the celestial influences that shape your destiny.
                  With 35 years of experience, she brings clarity and guidance to those
                  seeking answers in the stars.
                </p>
                <div className="video-features">
                  <div className="video-feature">
                    <i className="fas fa-star"></i>
                    <span>Expert Astrological Guidance</span>
                  </div>
                  <div className="video-feature">
                    <i className="fas fa-moon"></i>
                    <span>Lunar & Planetary Insights</span>
                  </div>
                  <div className="video-feature">
                    <i className="fas fa-sun"></i>
                    <span>Personalized Horoscope Analysis</span>
                  </div>
                </div>
                <Link className="video-button" to="https://www.youtube.com/@SurbhiAGupta" target='_blank'>
                  <i className="fas fa-play"></i>
                  Watch Introduction
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="video-container">
                <video 
                  autoPlay 
                  muted 
                  loop
                  poster="/src/assets/images/video-poster.jpg"
                  className="video-player"
                >
                  <source src="/src/assets/video/astrologer-surbhi-gupta.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section strip-bottom strip-position yellow-strip">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 mb-4 mb-lg-0 text-center">
              <div className='about-img-outer'>
                <img
                  src="src\assets\images\surbhi-about-img.png"
                  alt="About Us"
                  className="img-fluid about-image"
                />
              </div>
            </div>
            <div className="col-lg-7 about-us-content">
              <h2 className="display-5 fw-bold mb-4 sr-init sr-visible">About Surbhi Gupta</h2>
              <h4 className='sr-init sr-visible'>An expert in Palmistry, Numerology and signature analysis</h4>
              <p className="mb-4">
                Surbhi Gupta is a renowned astrologer from Jaipur, known for her intuitive accuracy and expertise in <b>Palmistry, Numerology, Signature Analysis, and Vaastu Shastra</b>. She began making predictions at just 13 and has since become a trusted name, offering guidance to individuals and celebrities alike.
              </p>
              <p className="mb-4">
                A postgraduate in Philosophy, Surbhi blends ancient knowledge with modern insight—providing <b>practical, ethical remedies</b> that help people overcome life’s challenges and unlock their true potential. She believes one hand represents karma, the other punya, and uses these divine maps to guide her clients with clarity and confidence.
              </p>
              <p className="mb-4">
                Her holistic approach includes cross-verification through numerology and signature analysis, ensuring each reading is personalized and results-driven. Consultations are available in <b>English and Hindi</b>, by appointment only.
              </p>
              <p>Surbhi's mission is to make astrology empowering—not superstitious—helping people transform their lives through awareness, alignment, and spiritual insight.</p>
            </div>
          </div>


        </div>
      </section>

      {/* Stats Countdown */}
      <section className='countdown-sec' ref={countdownRef}>
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6 ">
              <div className="stat-box">
                <span className="stat-number">{experienceCount}+</span>
                <span className="stat-label">Years of Experience</span>
              </div>
            </div>
            <div className="col-md-6 ">
              <div className="stat-box">
                <span className="stat-number">{clientCount.toLocaleString()}+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Celebrity Swiper Slider */}
      <CelebritySlider />

      {/* Narendra Modi Premium Section */}
      <section className="modi-premium-section">
        <div className="container">
          <div className="modi-premium-wrapper">
            <div className="modi-premium-left">
              <div className="modi-badge">
                <i className="fas fa-star"></i>
                <span>Featured Prediction</span>
              </div>
              <h2 className="modi-premium-title sr-init sr-visible">Narendra Modi</h2>
              <p className="modi-premium-subtitle sr-init sr-visible">Prime Ministerial Astrological Insights</p>
              <p className="modi-premium-text sr-init sr-visible">
                Discover the remarkable celestial predictions that accurately foretold India's political transformation and leadership journey
              </p>
               <Link to="/narendra-modi" className="modi-premium-btn">
                <span>Explore Predictions</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="feature-cards-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <i className="fas fa-award"></i>
                </div>
                <h3>Awards & Recognition</h3>
                <p>
                  Recognized for excellence in astrological services and contributions
                  to the spiritual community with numerous prestigious awards.
                </p>
                <Link to="/awards" className="feature-button">
                  <span>View Awards</span>
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <i className="fas fa-users"></i>
                </div>
                <h3>Celebrity Clients</h3>
                <p>
                  Trusted by high-profile celebrities and influential personalities
                  for confidential and accurate astrological guidance.
                </p>
                <Link to="/celebrities" className="feature-button">
                  <span>View Celebrities</span>
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <i className="fas fa-star"></i>
                </div>
                <h3>Predictions & Insights</h3>
                <p>
                  Accurate predictions and deep insights that have helped thousands
                  navigate life's challenges with confidence and clarity.
                </p>
                <Link to="/predictions" className="feature-button">
                  <span>View Predictions</span>
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <ServicesSection />

      {/* Other Services Section */}
      <OtherServicesSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Podcast Section */}
      <PodcastSection />

      {/* WhatsApp Section */}
      <section className="whatsapp-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="whatsapp-image">
                <div className="floating-elements">
                  <span className="float-element star-1">⭐</span>
                  <span className="float-element star-2">✦</span>
                  <span className="float-element star-3">🌙</span>
                  <span className="float-element star-4">✧</span>
                </div>
                <div className="whatsapp-circle">
                  <i className="fab fa-whatsapp"></i>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="whatsapp-content">
                <h2 className="whatsapp-title head-title">Get instant <span className="title-highlight">guidance</span> on WhatsApp
                </h2>
                <p className="whatsapp-description">
                  Experience personalized astrological consultations from the comfort of your home.
                  A trusted astrologer with years of experience is here to guide you through life’s challenges using ancient wisdom and modern insights.
                </p>

                <div className="whatsapp-benefits">
                  <div className="benefit-item">
                    <i className="fas fa-check-circle"></i>
                    <span>Instant Response Time</span>
                  </div>
                  <div className="benefit-item">
                    <i className="fas fa-check-circle"></i>
                    <span>Expert Astrologers Available</span>
                  </div>
                  <div className="benefit-item">
                    <i className="fas fa-check-circle"></i>
                    <span>Personalized Guidance</span>
                  </div>
                  <div className="benefit-item">
                    <i className="fas fa-check-circle"></i>
                    <span>24/7 Support</span>
                  </div>
                </div>

                <a
                  href="https://wa.me/919251151330"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-button"
                >
                  <i className="fab fa-whatsapp"></i>
                  <span>Start WhatsApp Chat</span>
                  <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <FaqSection />

      {/* Contact & Social Section */}
      <ContactSection />

      <Footer />

      {/* Consultation Popup */}
      <ConsultationPopup />
    </>
  );
};

export default HomePage;
