import React, { useState, useEffect, useRef } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AboutPage = () => {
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
      <section className="hero-section about-hero strip-bottom strip-position white-strip">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5"></div>
            <div className="col-lg-7">
              <div className='hero-section-content'>
              <h1><span>Hi, I’m</span>Surbhi Gupta</h1>
              <h3>and this is my story.</h3>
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
              <h2 className="display-5 fw-bold mb-4">About Surbhi Gupta</h2>
              <h4>An expert in Palmistry, Numerology and signature analysis</h4>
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
            <div className="col-md-6">
              <div className="stat-box">
                <span className="stat-number">{experienceCount}+</span>
                <span className="stat-label">Years of Experience</span>
              </div>
            </div>
            <div className="col-md-6">
              <div className="stat-box">
                <span className="stat-number">{clientCount.toLocaleString()}+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
            </div>
          </div>
          </div>
        </section>

      <Footer />
    </>
  );
};

export default AboutPage;
