import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TestimonialsSection from '../components/TestimonialsSection';

const NumerologyReportPage = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-5 numerology-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5"></div>
            <div className="col-lg-7">
              <div className="cslt-hero-content">
                <span className="cslt-hero-badge">
                  <i className="fas fa-sort-numeric-up"></i> Personalized Numerology Report
                </span>
                <h1 className="cslt-hero-title">Surabhi Name Analysis & Numerology</h1>
                <p className="cslt-hero-sub">Discover the hidden power of your name and align it with your destiny</p>
                <a
                  href="#plans"
                  rel="noopener noreferrer"
                  className="cslt-hero-btn"
                >
                  Order Your Report <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 — Intro (About-style) */}
      <section className="intro-section about-section strip-top strip-position yellow-strip">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-4 mb-lg-0 text-center">
              <div className="about-img-outer">
                <img
                  src="/src/assets/images/surbhi-about-img.png"
                  alt="Surabhi Name Numerology"
                  className="img-fluid about-image"
                />
              </div>
            </div>
            <div className="col-lg-6 about-us-content">
              <h2 className="display-5 fw-bold mb-3">The Hidden Power of Your Name</h2>
              <h4>Surabhi Name Analysis & Numerology</h4>
              <p className="mb-3">
                Your name is more than just an identity. In numerology, every letter carries a specific vibration and energy that can influence your life path.
              </p>
              <p className="mb-3">
                For the first time, the powerful numerology insights of <b>Surbhi Gupta</b>, with 35 years of experience in astrology and occult sciences, are being offered through a personalized Name Analysis & Correction Report.
              </p>
              <p className="mb-3">
                <b>This report reveals how your current name may be influencing your career growth, relationships, financial stability, and life opportunities.</b>
              </p>
              <p className="mb-4">
                Sometimes, even a small change in spelling or vibration can help align your name with your destiny.
              </p>
              <a href="#plans" rel="noopener noreferrer" className="kl-intro-btn">
                <i className="fas fa-sort-numeric-up"></i> Order Your Name Analysis <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Is This For You */}
      <section className="kl-reveals strip-top strip-position white-strip">
        <div className="kl-reveals-orb"></div>
        <div className="container position-relative">
          <div className="text-center mb-5">
            <span className="kl-reveals-eyebrow">Find Out If You Need This</span>
            <h2 className="kl-reveals-heading">Is This Report for You?</h2>
            <div className="cslt-areas-divider">
              <span></span><i className="fas fa-star"></i><span></span>
            </div>
            <p className="kl-reveals-note mt-3">This report may help if:</p>
          </div>

          <div className="row g-4 justify-content-center">
            {[
              { icon: 'fas fa-lock', title: 'Feeling Stuck', color: '#c0792a', text: 'You feel stuck despite working hard — efforts don\'t seem to convert into results.' },
              { icon: 'fas fa-door-open', title: 'Missed Opportunities', color: '#c0392b', text: 'Opportunities come but success doesn\'t stay — things slip away at the last moment.' },
              { icon: 'fas fa-hourglass-half', title: 'Repeated Delays', color: '#8e44ad', text: 'You are facing repeated delays or obstacles in career, business, or personal life.' },
              { icon: 'fas fa-chart-line', title: 'Career & Business Growth', color: '#27ae60', text: 'You want to improve career or business growth and attract better opportunities.' },
              { icon: 'fas fa-balance-scale', title: 'Better Life Balance', color: '#2980b9', text: 'You want a numerology-aligned name for better life balance and energy alignment.' },
            ].map((item, i) => (
              <div key={i} className="col-lg-4 col-md-6">
                <div className="kl-reveal-card" style={{ '--kl-color': item.color }}>
                  <div className="kl-reveal-icon"><i className={item.icon}></i></div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="kl-reveals-note text-center mt-4">
            Your name's vibration may be silently affecting your life. Understanding it can help you align with the right energy.
          </p>
        </div>
      </section>

      {/* Section 3 — What You Will Discover */}
      <section className="nr-disc strip-top strip-position brown-strip">
        <div className="container position-relative">
          <div className="text-center mb-5">
            <div className="nr-disc-mandala"><i className="fas fa-sort-numeric-up"></i></div>
            <span className="nr-disc-label">Your Personalized Report</span>
            <h2 className="nr-disc-title">What You Will Discover</h2>
            <p className="nr-disc-sub">Your Surabhi Name Numerology Report includes detailed insights across these key areas</p>
          </div>

          <div className="nr-disc-pills">
            {[
              { icon: 'fas fa-wave-square', title: 'Name Vibration Analysis', desc: 'Understanding the energy and number behind your current name.' },
              { icon: 'fas fa-link', title: 'Birth Number Compatibility', desc: 'How your name aligns with your birth date and destiny number.' },
              { icon: 'fas fa-chart-line', title: 'Future Predictions', desc: 'Insights about career, relationships, and life direction.' },
              { icon: 'fas fa-pen-fancy', title: 'Name Correction', desc: 'Corrected name spellings aligned with your numerology chart.' },
              { icon: 'fas fa-hand-holding-heart', title: 'Guidance & Remedies', desc: 'Simple guidance to align your energy and life path.' },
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
        </div>
      </section>

      {/* Section 4 — Prepared By */}
      <section className="kl-author strip-top strip-position yellow-strip">
        <div className="container">
          <div className="row">
            <div className="col-lg-5"></div>
            <div className="col-lg-7">
              <div className="kl-author-content">
                <h2 className="kl-author-title">Prepared by <span>Surbhi Gupta</span></h2>
                <div className="kl-author-line"></div>
                <p>With over <strong>35 years of experience</strong>, Surbhi Gupta has guided thousands of people through astrology, numerology, and spiritual insights.</p>
                <p>For the first time, her numerology predictions and name analysis insights are being offered through a structured <strong>Name Numerology Report</strong>, making her guidance accessible to more people.</p>
                <p>This report helps you understand whether your name supports your success — or <strong>silently blocks it.</strong></p>
                <a href="#plans"  rel="noopener noreferrer" className="kl-author-btn">
                  <i className="fas fa-sort-numeric-up"></i> Get Your Name Analysis <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — Pricing Plans */}
      <section className="kl-pricing strip-top strip-position white-strip" id="plans">
        <div className="container">
          <div className="text-center mb-5">
            <span className="kl-reveals-eyebrow">Choose Your Path</span>
            <h2 className="kl-reveals-heading">Choose Your Service</h2>
            <div className="cslt-areas-divider">
              <span></span><i className="fas fa-star"></i><span></span>
            </div>
          </div>

          <div className="row g-4 justify-content-center">
            {/* Plan 1 */}
            <div className="col-lg-4">
              <div className="kl-plan">
                <div className="kl-plan-header">
                  <div className="kl-plan-icon"><i className="fas fa-search"></i></div>
                  <h3>Name Analysis</h3>
                  <p className="kl-plan-desc">Detailed numerology analysis of your current name</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount"><del className="kl-plan-amount">2,999</del> 1,100</span>
                </div>
                <ul className="kl-plan-includes">
                  <li><i className="fas fa-check"></i> Name vibration analysis</li>
                  <li><i className="fas fa-check"></i> Compatibility with birth numbers</li>
                  <li><i className="fas fa-check"></i> Insights about career, luck & relationships</li>
                </ul>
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
                  <div className="kl-plan-icon"><i className="fas fa-pen-fancy"></i></div>
                  <h3>Name Analysis + Correction + Report</h3>
                  <p className="kl-plan-desc">Complete numerology report with corrected name suggestions</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount">5,100</span>
                </div>
                <ul className="kl-plan-includes">
                  <li><i className="fas fa-check"></i> Name vibration analysis</li>
                  <li><i className="fas fa-check"></i> Numerology prediction report</li>
                  <li><i className="fas fa-check"></i> 2–3 corrected name suggestions</li>
                  <li><i className="fas fa-check"></i> Explanation of each correction</li>
                </ul>
                <a href="https://wa.me/message/KBWV25C7LJRYP1" target="_blank" rel="noopener noreferrer" className="kl-plan-btn">
                  Order Now <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>

            {/* Plan 3 */}
            <div className="col-lg-4">
              <div className="kl-plan kl-plan-premium">
                <div className="kl-plan-ribbon premium">Premium</div>
                <div className="kl-plan-header">
                  <div className="kl-plan-icon"><i className="fas fa-phone-alt"></i></div>
                  <h3>Complete Analysis + Call Consultation</h3>
                  <p className="kl-plan-desc">Deep numerology guidance directly from Surbhi Gupta</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount">11,000</span>
                </div>
                <ul className="kl-plan-includes">
                  <li><i className="fas fa-check"></i> Name vibration analysis</li>
                  <li><i className="fas fa-check"></i> Complete numerology report</li>
                  <li><i className="fas fa-check"></i> Corrected name suggestions</li>
                  <li><i className="fas fa-check"></i> 30-Minute Personal Call Consultation</li>
                </ul>
                <a href="https://wa.me/message/KBWV25C7LJRYP1" target="_blank" rel="noopener noreferrer" className="kl-plan-btn gold">
                  Order Now <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Info Required + Delivery */}
      <section className="kl-id-sec strip-top strip-position yellow-strip strip-position-before strip-bottom-before white-strip-before">
        <div className="container">
          <div className="text-center mb-5">
            <span className="kl-reveals-eyebrow">How It Works</span>
            <h2 className="kl-reveals-heading">Get Your Report in 3 Simple Steps</h2>
            <div className="cslt-areas-divider">
              <span></span><i className="fas fa-star"></i><span></span>
            </div>
          </div>

          <div className="kl-steps">
            <div className="kl-step">
              <div className="kl-step-num">1</div>
              <div className="kl-step-icon"><i className="fas fa-file-alt"></i></div>
              <h4>Share Your Details</h4>
              <p>Name & birth information</p>
            </div>
            <div className="kl-step-arrow"><i className="fas fa-chevron-right"></i></div>
            <div className="kl-step">
              <div className="kl-step-num">2</div>
              <div className="kl-step-icon"><i className="fas fa-calculator"></i></div>
              <h4>We Analyze Your Name</h4>
              <p>Expert numerology by Surbhi Gupta</p>
            </div>
            <div className="kl-step-arrow"><i className="fas fa-chevron-right"></i></div>
            <div className="kl-step">
              <div className="kl-step-num">3</div>
              <div className="kl-step-icon"><i className="fas fa-paper-plane"></i></div>
              <h4>Receive Your Report</h4>
              <p>Via WhatsApp & Email</p>
            </div>
          </div>

          <div className="kl-id-grid">
            <div className="kl-id-block">
              <h3><i className="fas fa-clipboard-list"></i> Information Required</h3>
              <div className="kl-id-fields">
                {[
                  { icon: 'fas fa-user', label: 'Full Name', desc: 'Current name as used' },
                  { icon: 'fas fa-calendar-alt', label: 'Date of Birth', desc: 'DD / MM / YYYY' },
                  { icon: 'fas fa-clock', label: 'Time of Birth', desc: 'As accurate as possible' },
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
            <i className="fas fa-shield-alt"></i> Your information is kept strictly confidential and used only for numerology analysis.
          </p>
        </div>
      </section>

      {/* Section 7 — CTA */}
      <section className="kl-cta">
        <div className="kl-cta-overlay"></div>
        <div className="container position-relative text-center">
          <h2 className="kl-cta-title">The Right Name Can Change Everything</h2>
          <p className="kl-cta-text">Your name carries energy that influences how opportunities, success, and relationships flow into your life. Through Surabhi Name Numerology, discover whether your name is aligned with your destiny — and how a simple correction could bring new possibilities.</p>
          <div className="kl-cta-divider">
            <span></span><i className="fas fa-star"></i><span></span>
          </div>
          <p className="kl-cta-golden">Understand your name. Align your destiny.</p>
          <a
            href="#plans"
            rel="noopener noreferrer"
            className="kl-cta-btn"
          >
            <i className="fas fa-sort-numeric-up"></i>
            Order Your Name Analysis Today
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

export default NumerologyReportPage;
