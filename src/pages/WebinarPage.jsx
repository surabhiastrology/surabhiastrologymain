import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TestimonialsSection from '../components/TestimonialsSection';

const WebinarPage = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-5 numerology-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6"></div>
            <div className="col-lg-6">
              <div className="cslt-hero-content">
                <span className="cslt-hero-badge">
                  <i className="fas fa-video"></i> Live Webinar
                </span>
                <h1 className="cslt-hero-title">Surabhi Kundli Wisdom Webinar</h1>
                <p className="cslt-hero-sub">Learn to understand your Kundli and life's hidden patterns with Surbhi Gupta</p>
                <a
                  href="https://wa.me/message/KBWV25C7LJRYP1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cslt-hero-btn"
                >
                  Reserve Your Spot <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 — Intro */}
      <section className="intro-section about-section strip-top strip-position yellow-strip">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-4 mb-lg-0 text-center">
              <div className="about-img-outer">
                <img
                  src="/src/assets/images/surbhi-about-img.png"
                  alt="Surbhi Kundli Wisdom Webinar"
                  className="img-fluid about-image"
                />
              </div>
            </div>
            <div className="col-lg-6 about-us-content">
              <h2 className="display-5 fw-bold mb-3 intro-section-title">Learn to Understand Your Kundli</h2>
              <h4>And Life's Hidden Patterns</h4>
              <p className="mb-3">
                Many people get their Kundli created… but very few truly understand what it means.
              </p>
              <p className="mb-3">
                For the first time, <b>Surbhi Gupta</b>, with 35 years of experience in Vedic Astrology, is hosting a special live webinar where she will help you understand the real meaning of your birth chart and planetary influences.
              </p>
              <p className="mb-3">
                <b>Your Kundli is not just a chart of planets.</b> It is a map of your life journey, revealing insights about your career, relationships, money, health, and personal growth.
              </p>
              <p className="mb-4">
                In this session, Surbhi Gupta will guide you through the fundamentals of Kundli interpretation in a simple and practical way.
              </p>
              <a href="https://wa.me/message/KBWV25C7LJRYP1" target="_blank" rel="noopener noreferrer" className="kl-intro-btn">
                <i className="fas fa-video"></i> Register Now <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Why This Webinar */}
      <section className="wb-why2 strip-top strip-position white-strip">
        <img src="/src/assets/images/zodiac-sign.png" alt="" className="wb-why2-zodiac wb-why2-zodiac-l" />
        <img src="/src/assets/images/zodiac-sign.png" alt="" className="wb-why2-zodiac wb-why2-zodiac-r" />
        <div className="container position-relative">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <div className="wb-why2-left">
                <div className="wb-why2-badge"><i className="fas fa-gem"></i> What Makes It Different</div>
                <h2 className="wb-why2-title">Why This Webinar is Special</h2>
                <div className="wb-why2-stats">
                  <div className="wb-why2-stat">
                    <span>35+</span>
                    <p>Years of Expertise</p>
                  </div>
                  <div className="wb-why2-stat">
                    <span>Live</span>
                    <p>Interactive Session</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="wb-why2-right">
                <div className="wb-why2-card">
                  <div className="wb-why2-card-icon"><i className="fas fa-scroll"></i></div>
                  <p>Many people have a Kundli but <strong>never learn how to read it.</strong> They rely only on predictions from others, while the chart itself already holds deep insights about their life path.</p>
                </div>
                <div className="wb-why2-card wb-why2-card-accent">
                  <div className="wb-why2-card-icon"><i className="fas fa-lightbulb"></i></div>
                  <p>This webinar is designed to help you understand your Kundli in a <strong>simple and logical way</strong>, without unnecessary fear or confusion.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — What You Will Learn */}
      <section className="nr-disc strip-top strip-position brown-strip">
        <div className="container position-relative">
          <div className="text-center mb-5">
            <div className="nr-disc-mandala"><i className="fas fa-graduation-cap"></i></div>
            <span className="nr-disc-label">Live Learning Session</span>
            <h2 className="nr-disc-title">What You Will Learn</h2>
            <p className="nr-disc-sub">During this live webinar, you will discover:</p>
          </div>

          <div className="nr-disc-pills">
            {[
              { icon: 'fas fa-th', title: 'Kundli Structure', desc: 'How to understand the basic structure of a Kundli.' },
              { icon: 'fas fa-globe', title: 'Planets & Houses', desc: 'The role of planets, houses, and zodiac signs.' },
              { icon: 'fas fa-clock', title: 'Planetary Periods', desc: 'How planetary periods (Dashas) influence life events.' },
              { icon: 'fas fa-chart-line', title: 'Life Connections', desc: 'How astrology connects to career, relationships, and finances.' },
              { icon: 'fas fa-search', title: 'Strengths & Challenges', desc: 'How to identify strengths and challenges in your birth chart.' },
            ].map((item, i) => (
              <div key={i} className="nr-disc-pill">
                <div className="nr-disc-pill-dots">
                  <span></span><span></span><span></span>
                </div>
                <div className="nr-disc-pill-default">
                  <div className="nr-disc-pill-icon"><i className={item.icon}></i></div>
                  <h4>{item.title}</h4>
                </div>
                <div className="nr-disc-pill-hover">
                  <p>{item.desc}</p>
                </div>
                <div className="nr-disc-pill-dots bottom">
                  <span></span><span></span><span></span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center mt-4" style={{ color: '#999', fontFamily: "'Raleway', sans-serif", fontSize: '0.9rem', fontStyle: 'italic' }}>
            This session will help you see your Kundli not as something mysterious, but as a tool for clarity and self-understanding.
          </p>
        </div>
      </section>

      {/* Section 4 — Who Should Attend */}
      <section className="wb-who strip-top strip-position yellow-strip">
        <div className="container">
          <div className="text-center mb-5">
            <span className="kl-reveals-eyebrow" style={{ color: 'var(--accent-color)' }}>Perfect For</span>
            <h2 className="wb-who-title">Who Should Attend This Webinar</h2>
          </div>

          <div className="row g-4 justify-content-center">
            {[
              { icon: 'fas fa-scroll', text: 'People who already have a Kundli but don\'t understand it' },
              { icon: 'fas fa-seedling', text: 'Beginners curious about astrology' },
              { icon: 'fas fa-compass', text: 'Individuals looking for clarity about their life path' },
              { icon: 'fas fa-sun', text: 'Anyone interested in learning how planetary energies influence life' },
            ].map((item, i) => (
              <div key={i} className="col-lg-3 col-md-6">
                <div className="wb-who-card">
                  <div className="wb-who-card-icon"><i className={item.icon}></i></div>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="wb-who-note text-center">You do not need any prior astrology knowledge to attend.</p>
        </div>
      </section>

      {/* Section 5 — About Surbhi */}
      <section className="kl-author strip-top strip-position brown-strip">
        <div className="container">
          <div className="row">
            <div className="col-lg-5"></div>
            <div className="col-lg-7">
              <div className="kl-author-content">
                <h2 className="kl-author-title">About <span>Surbhi Gupta</span></h2>
                <div className="kl-author-line"></div>
                <p>Surbhi Gupta is a renowned astrologer with <strong>35 years of experience</strong> in Vedic astrology and spiritual sciences.</p>
                <p>Over the years, she has guided countless individuals through insights about <strong>career decisions, relationships, financial growth, and personal challenges.</strong></p>
                <p>Now, through this exclusive webinar, she is sharing her knowledge to help people understand the <strong>wisdom hidden in their own Kundli.</strong></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Webinar Details + CTA */}
      <section className="wb-details strip-top strip-position yellow-strip">
        <div className="container">
          <div className="row g-4">
            {/* Details Card */}
            <div className="col-lg-7">
              <div className="wb-details-card">
                <h2 className="wb-details-title">Webinar Details</h2>
                <div className="wb-details-grid">
                  <div className="wb-detail-item">
                    <div className="wb-detail-icon"><i className="fas fa-calendar-alt"></i></div>
                    <div>
                      <strong>Date</strong>
                      <span>To Be Announced</span>
                    </div>
                  </div>
                  <div className="wb-detail-item">
                    <div className="wb-detail-icon"><i className="fas fa-clock"></i></div>
                    <div>
                      <strong>Duration</strong>
                      <span>Approx. 2 – 2.5 Hours</span>
                    </div>
                  </div>
                  <div className="wb-detail-item">
                    <div className="wb-detail-icon"><i className="fas fa-laptop"></i></div>
                    <div>
                      <strong>Platform</strong>
                      <span>Live Online Session (Zoom)</span>
                    </div>
                  </div>
                  <div className="wb-detail-item">
                    <div className="wb-detail-icon"><i className="fas fa-language"></i></div>
                    <div>
                      <strong>Language</strong>
                      <span>Simple Hindi + English (Hinglish)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="col-lg-5">
              <div className="wb-cta-card">
                <div className="wb-cta-badge"><i className="fas fa-fire"></i> Limited Seats</div>
                <h3>Reserve Your Spot Now</h3>
                <p>To maintain the quality of the learning experience, limited seats are available for this webinar.</p>
                <p className="wb-cta-note"><i className="fas fa-check-circle"></i> Participants will receive confirmation and joining details on WhatsApp after registration.</p>
                <a
                  href="https://wa.me/message/KBWV25C7LJRYP1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wb-cta-btn"
                >
                  <i className="fab fa-whatsapp"></i> Register on WhatsApp <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 — Final CTA */}
      <section className="kl-cta">
        <div className="kl-cta-overlay"></div>
        <div className="container position-relative text-center">
          <h2 className="kl-cta-title">This is Your Opportunity</h2>
          <p className="kl-cta-text">Finally understand the deeper meaning of your Kundli and planetary influences. Join the Surbhi Kundli Wisdom Webinar and discover how astrology can bring clarity to your life.</p>
          <div className="kl-cta-divider">
            <span></span><i className="fas fa-star"></i><span></span>
          </div>
          <p className="kl-cta-golden">Join the Surbhi Kundli Wisdom Webinar</p>
          <a
            href="https://wa.me/message/KBWV25C7LJRYP1"
            target="_blank"
            rel="noopener noreferrer"
            className="kl-cta-btn"
          >
            <i className="fas fa-video"></i>
            Register Now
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

export default WebinarPage;
