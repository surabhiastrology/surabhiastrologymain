import React, { useEffect, useRef } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TestimonialsSection from '../components/TestimonialsSection';

const KundliPage = () => {
  const razorpayRef = useRef(null);

  useEffect(() => {
    if (razorpayRef.current) {
      razorpayRef.current.innerHTML = '';
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/payment-button.js';
      script.setAttribute('data-payment_button_id', 'pl_SWdEari4I8SbbF');
      script.async = true;
      razorpayRef.current.appendChild(script);
    }
  }, []);

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6"></div>
            <div className="col-lg-6">
              <div className="cslt-hero-content">
                <span className="cslt-hero-badge">
                  <i className="fas fa-scroll"></i> Personalized Vedic Report
                </span>
                <h1 className="cslt-hero-title">Surabhi Kundli</h1>
                <p className="cslt-hero-sub">Your next 10 years — decoded through the ancient wisdom of Vedic Astrology</p>
                <a
                  href="#plans"
                  rel="noopener noreferrer"
                  className="cslt-hero-btn"
                >
                  Order Your Kundli <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 — Intro */}
      <section className="kl-intro strip-top strip-position yellow-strip">
        <div className="container position-relative">
          <div className="kl-intro-center">
            {/* <span className="kl-intro-label"><i className="fas fa-star"></i> The Blueprint of Your Future</span> */}
            <h2 className="kl-intro-title">Your Life's Next 10 Years —<br />Revealed Through Astrology</h2>
            <div className="kl-intro-divider"><span></span><i className="fas fa-moon"></i><span></span></div>
            <p>For the first time ever, the powerful astrological insights of <strong>Surbhi Gupta</strong>, with 35 years of experience in Vedic Astrology, are being offered through a personalized Surabhi Kundli prediction report.</p>
            <p className="kl-intro-highlight">This is not just a horoscope.</p>
            <p>It is a carefully analyzed astrological blueprint that reveals the major events, opportunities, and turning points that may shape your life over the next 10 years.</p>
            <p>Your birth chart already holds answers about your career, finances, relationships, health, and life direction. Through Surabhi Kundli, these hidden planetary insights are interpreted and presented in a clear and meaningful way to help you understand the journey ahead.</p>
            <a href="#plans" rel="noopener noreferrer" className="kl-intro-btn">
              <i className="fas fa-scroll"></i> Order Your Surabhi Kundli <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </section>

      {/* Section 2 — What Your Kundli Reveals */}
      <section className="kl-reveals strip-top strip-position white-strip">
        <div className="kl-reveals-orb"></div>
        <div className="container position-relative">
          <div className="text-center mb-5">
            <span className="kl-reveals-eyebrow">Your 10-Year Prediction Report</span>
            <h2 className="kl-reveals-heading">What Your Kundli Will Reveal</h2>
            <div className="cslt-areas-divider">
              <span></span><i className="fas fa-star"></i><span></span>
            </div>
          </div>

          <div className="row g-4 justify-content-center">
            {[
              { icon: 'fas fa-briefcase', title: 'Career & Growth', color: '#c0792a', text: 'Understand the periods of professional progress, stability, and major opportunities in your career.' },
              { icon: 'fas fa-heart', title: 'Love & Relationships', color: '#c0392b', text: 'Discover insights about marriage timing, compatibility, emotional patterns, and relationship cycles.' },
              { icon: 'fas fa-coins', title: 'Money & Financial Stability', color: '#27ae60', text: 'Learn about phases of financial growth, investment opportunities, and wealth-building periods.' },
              { icon: 'fas fa-spa', title: 'Health & Life Balance', color: '#2980b9', text: 'Understand the energy patterns and planetary influences affecting your health and well-being.' },
              { icon: 'fas fa-sync-alt', title: 'Major Life Turning Points', color: '#8e44ad', text: 'Identify important planetary periods that may bring significant changes, challenges, or breakthroughs.' },
            ].map((item, i) => (
              <div key={i} className='col-lg-4 col-md-6'>
                <div className="kl-reveal-card" style={{ '--kl-color': item.color }}>
                  <div className="kl-reveal-icon"><i className={item.icon}></i></div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="kl-reveals-note text-center mt-4">
            Each report is prepared using your unique birth chart, ensuring predictions aligned with your planetary blueprint.
          </p>
        </div>
      </section>

      {/* Section 3 — Prepared By */}
      <section className="kl-author strip-top strip-position brown-strip">
        <div className="container">
          <div className="row">
            <div className="col-lg-5"></div>
            <div className="col-lg-7">
              <div className="kl-author-content surbhi-content">
                <h2 className="kl-author-title">Prepared by <span>Surbhi Gupta</span></h2>
                <div className="kl-author-line"></div>
                <p>With <strong>35 years of experience</strong>, Surbhi Gupta has guided thousands of individuals through the wisdom of astrology.</p>
                <p>For the <strong>first time</strong>, her insights are being presented through <strong>Surabhi Kundli</strong>, making her astrological guidance accessible through a <strong>structured and detailed prediction report.</strong></p>
                <p>This report helps you understand the deeper patterns influencing your <strong>life decisions, opportunities, and future growth.</strong></p>
                <a href="#plans" rel="noopener noreferrer" className="kl-author-btn">
                  <i className="fas fa-scroll"></i> Get Your Personalized Prediction <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Pricing Plans */}
      <section className="kl-pricing strip-top strip-position yellow-strip" id="plans">
        <div className="container">
          <div className="text-center mb-5">
            <span className="kl-reveals-eyebrow">Choose Your Path</span>
            <h2 className="kl-reveals-heading">Choose Your Surabhi Kundli Service</h2>
            <div className="cslt-areas-divider">
              <span></span><i className="fas fa-star"></i><span></span>
            </div>
          </div>

          <div className="row g-4 justify-content-center">
            {/* Plan 1 */}
            <div className="col-lg-4">
              <div className="kl-plan">
                <div className="kl-plan-header">
                  <div className="kl-plan-icon"><i className="fas fa-scroll"></i></div>
                  <h3>10-Year Prediction Report</h3>
                  <p className="kl-plan-desc">Detailed astrological prediction report based on your birth chart</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount"><del className="kl-plan-amount">2,999</del> 999</span>
                </div>
                <div className="kl-plan-delivery">
                  <i className="fab fa-whatsapp"></i> WhatsApp &nbsp;&nbsp; <i className="fas fa-envelope"></i> Email
                </div>
                <a href="https://wa.me/message/KBWV25C7LJRYP1" target="_blank" rel="noopener noreferrer" className="kl-plan-btn">
                  Order Now <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>

            {/* Plan 2 */}
            <div className="col-lg-4">
              <div className="kl-plan kl-plan-featured">
                <div className="kl-plan-ribbon">Most Popular</div>
                <div className="kl-plan-header">
                  <div className="kl-plan-icon"><i className="fas fa-comments"></i></div>
                  <h3>10-Year Prediction + Personal Question</h3>
                  <p className="kl-plan-desc">Report + ask one personal question via WhatsApp chat</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount"><del className="kl-plan-amount">5,100</del> 2,999</span>
                </div>
                <ul className="kl-plan-includes">
                  <li><i className="fas fa-check"></i> 10-Year Prediction Report</li>
                  <li><i className="fas fa-check"></i> WhatsApp Chat for 1 Personal Question</li>
                </ul>
                <form className="kl-razorpay-wrap" ref={razorpayRef}></form>
              </div>
            </div>

            {/* Plan 3 */}
            <div className="col-lg-4">
              <div className="kl-plan kl-plan-premium">
                <div className="kl-plan-ribbon premium">Premium</div>
                <div className="kl-plan-header">
                  <div className="kl-plan-icon"><i className="fas fa-phone"></i></div>
                  <h3>Complete Astrology Guidance</h3>
                  <p className="kl-plan-desc">Deeper astrological guidance directly from Surbhi Gupta</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount">11,000</span>
                </div>
                <ul className="kl-plan-includes">
                  <li><i className="fas fa-check"></i> 10-Year Prediction Report</li>
                  <li><i className="fas fa-check"></i> WhatsApp Chat for 1 Personal Question</li>
                  <li><i className="fas fa-check"></i> 30-Minute Call Consultation</li>
                </ul>
                <a href="https://wa.me/message/KBWV25C7LJRYP1" target="_blank" rel="noopener noreferrer" className="kl-plan-btn gold">
                  Order Now <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 & 6 — Info Required + Delivery */}
      <section className="kl-id-sec strip-top strip-position white-strip strip-position-before strip-bottom-before white-strip-before">
        <div className="container">
          <div className="text-center mb-5">
            <span className="kl-reveals-eyebrow">How It Works</span>
            <h2 className="kl-reveals-heading">Get Your Kundli in 3 Simple Steps</h2>
            <div className="cslt-areas-divider">
              <span></span><i className="fas fa-star"></i><span></span>
            </div>
          </div>

          {/* Steps */}
          <div className="kl-steps">
            <div className="kl-step">
              <div className="kl-step-num">1</div>
              <div className="kl-step-icon"><i className="fas fa-file-alt"></i></div>
              <h4>Share Your Details</h4>
              <p>Provide your birth information</p>
            </div>
            <div className="kl-step-arrow"><i className="fas fa-chevron-right"></i></div>
            <div className="kl-step">
              <div className="kl-step-num">2</div>
              <div className="kl-step-icon"><i className="fas fa-scroll"></i></div>
              <h4>We Prepare Your Kundli</h4>
              <p>Expert analysis by Surbhi Gupta</p>
            </div>
            <div className="kl-step-arrow"><i className="fas fa-chevron-right"></i></div>
            <div className="kl-step">
              <div className="kl-step-num">3</div>
              <div className="kl-step-icon"><i className="fas fa-paper-plane"></i></div>
              <h4>Receive Your Report</h4>
              <p>Via WhatsApp & Email</p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="kl-id-grid">
            <div className="kl-id-block">
              <h3><i className="fas fa-clipboard-list"></i> Information Required</h3>
              <div className="kl-id-fields">
                {[
                  { icon: 'fas fa-user', label: 'Full Name', desc: 'As per birth records' },
                  { icon: 'fas fa-calendar-alt', label: 'Date of Birth', desc: 'DD / MM / YYYY' },
                  { icon: 'fas fa-clock', label: 'Exact Time of Birth', desc: 'As accurate as possible' },
                  { icon: 'fas fa-map-marker-alt', label: 'Place of Birth', desc: 'City & State' },
                ].map((item, i) => (
                  <div key={i} className="kl-id-field">
                    <div className="kl-id-field-icon"><i className={item.icon}></i></div>
                    <div>
                      <strong>{item.label}</strong>
                      <span>{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="kl-id-block">
              <h3><i className="fas fa-truck"></i> Delivery Details</h3>
              <div className="kl-id-del-cards">
                <div className="kl-id-del-card">
                  <div className="kl-id-del-icon wa"><i className="fab fa-whatsapp"></i></div>
                  <strong>WhatsApp</strong>
                  <span>Quick & convenient</span>
                </div>
                <div className="kl-id-del-card">
                  <div className="kl-id-del-icon em"><i className="fas fa-envelope"></i></div>
                  <strong>Email</strong>
                  <span>Detailed PDF report</span>
                </div>
              </div>
              <div className="kl-id-del-time">
                <i className="fas fa-clock"></i> Delivered within <strong>3–5 working days</strong>
              </div>
            </div>
          </div>

          <p className="kl-id-footnote text-center">
            <i className="fas fa-shield-alt"></i> Your information is kept strictly confidential and used only for Kundli preparation.
          </p>
        </div>
      </section>

      {/* Section 7 — CTA */}
      <section className="kl-cta">
        <div className="kl-cta-overlay"></div>
        <div className="container position-relative text-center">
          <h2 className="kl-cta-title">Discover What the Next 10 Years May Hold</h2>
          <p className="kl-cta-text">Your birth chart already carries the map of your life journey. Through Surabhi Kundli, unlock the insights that can help you prepare for the future, understand life's patterns, and make more confident decisions.</p>
          <div className="kl-cta-divider">
            <span></span><i className="fas fa-star"></i><span></span>
          </div>
          <p className="kl-cta-golden">Unlock the wisdom hidden in your stars.</p>
          <a
            href="#plans"
            rel="noopener noreferrer"
            className="kl-cta-btn"
          >
            <i className="fas fa-scroll"></i>
            Order Your Surabhi Kundli Today
            <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </section>

       {/* Testimonials Section */}
      <TestimonialsSection />

      <Footer />
    </>
  );
};

export default KundliPage;
