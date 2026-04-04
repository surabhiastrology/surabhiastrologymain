import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ZodiacSlider from '../components/ZodiacSlider';
import TestimonialsSection from '../components/TestimonialsSection';

const BabyReportPage = () => {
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
                  <i className="fas fa-baby"></i> Personalized Baby Report
                </span>
                <h1 className="cslt-hero-title">Surabhi Baby Report</h1>
                <p className="cslt-hero-sub">Discover the perfect name & future insights for your baby through Vedic Astrology & Numerology</p>
                <a
                  href="#plans"
                  rel="noopener noreferrer"
                  className="cslt-hero-btn"
                >
                  Order Baby Report <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zodiac Sign Swiper Slider */}
        <ZodiacSlider />

      {/* Section 1 — Intro */}
      <section className="kl-author strip-top strip-position yellow-strip">
        <div className="container">
          <div className="row">
            <div className="col-lg-5"></div>
            <div className="col-lg-7">
              <div className="kl-author-content">
                <h2 className="kl-author-title">Discover the Perfect Name <span>for Your Baby</span></h2>
                <div className="kl-author-line"></div>
                <p>Your baby's name is not just a beautiful identity. In astrology and numerology, it carries vibrations that influence <strong>personality, confidence, opportunities, and life direction.</strong></p>
                <p>For the first time, the powerful astrological and numerological insights of <strong>Surbhi Gupta</strong>, with 35 years of experience, are being offered through a personalized Baby Report & Name Prediction.</p>
                <p>Using your baby's birth chart and numerology, Surbhi Gupta carefully analyzes planetary energies to suggest names that <strong>align with your baby's destiny, strengths, and life journey.</strong></p>
                <p>This report helps parents choose a name that is not only meaningful but also <strong>energetically aligned with the child's future.</strong></p>
                <a href="#plans" rel="noopener noreferrer" className="kl-author-btn">
                  <i className="fas fa-baby"></i> Get Your Baby Report <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Why Name Matters */}
      <section className="wb-why2 strip-top strip-position white-strip">
        <img src="/src/assets/images/zodiac-sign.png" alt="" className="wb-why2-zodiac wb-why2-zodiac-l" />
        <img src="/src/assets/images/zodiac-sign.png" alt="" className="wb-why2-zodiac wb-why2-zodiac-r" />
        <div className="container position-relative">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <div className="wb-why2-left">
                <div className="wb-why2-badge"><i className="fas fa-star"></i> Why It Matters</div>
                <h2 className="wb-why2-title">Why Your Baby's Name Matters</h2>
                <div className="wb-why2-stats">
                  <div className="wb-why2-stat">
                    <span>35+</span>
                    <p>Years of Expertise</p>
                  </div>
                  <div className="wb-why2-stat">
                    <span>Vedic</span>
                    <p>Astrology Based</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="wb-why2-right">
                <div className="wb-why2-card">
                  <div className="wb-why2-card-icon"><i className="fas fa-om"></i></div>
                  <p>In astrology and numerology, <strong>every letter carries a specific vibration.</strong> A well-aligned name can support your child's confidence, success, emotional balance, and life direction.</p>
                </div>
                <div className="wb-why2-card wb-why2-card-accent">
                  <div className="wb-why2-card-icon"><i className="fas fa-baby"></i></div>
                  <p>Through Surabhi Baby Report, the name is carefully analyzed and selected based on both <strong>astrology and numerology calculations</strong> to align with your baby's birth chart.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — What You Will Receive */}
      <section className="nr-disc strip-top strip-position brown-strip">
        <div className="container position-relative">
          <div className="text-center mb-5">
            <div className="nr-disc-mandala"><i className="fas fa-baby"></i></div>
            <span className="nr-disc-label">Your Personalized Report</span>
            <h2 className="nr-disc-title">What You Will Receive</h2>
            <p className="nr-disc-sub">Your personalized Baby Report includes:</p>
          </div>

          <div className="nr-disc-pills">
            {[
              { icon: 'fas fa-chart-pie', title: 'Birth Chart Analysis', desc: 'Understanding your baby\'s planetary alignment and life path.' },
              { icon: 'fas fa-sort-numeric-up', title: 'Numerology Analysis', desc: 'Calculating Mulank and Destiny numbers for the right name vibrations.' },
              { icon: 'fas fa-pen-fancy', title: 'Name Suggestions', desc: 'Carefully selected name options aligned with your baby\'s birth chart.' },
              { icon: 'fas fa-book-open', title: 'Name Meaning', desc: 'How the chosen name supports your baby\'s personality and growth.' },
              { icon: 'fas fa-star', title: 'Future Insights', desc: 'Predictions about your baby\'s strengths, talents, and life direction.' },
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
      <section className="intro-section about-section strip-top strip-position yellow-strip">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0 text-center">
              <div className="about-img-outer">
                <img
                  src="/src/assets/images/surbhi-about-img.png"
                  alt="Surbhi Gupta"
                  className="img-fluid about-image"
                />
              </div>
            </div>
            <div className="col-lg-6 about-us-content">
              <h2 className="display-5 fw-bold mb-3">Prepared by Surbhi Gupta</h2>
              <h4>35 Years of Vedic Astrology & Numerology</h4>
              <p className="mb-3">
                With 35 years of experience in Vedic Astrology and Numerology, Surbhi Gupta has guided thousands of individuals and families through astrological insights.
              </p>
              <p className="mb-3">
                For the first time, her expertise is being offered through <b>Surabhi Baby Report</b>, helping parents choose a name that supports their child's future journey.
              </p>
              <p className="mb-4">
                This report is carefully prepared using <b>astrology calculations and numerology analysis</b> based on your baby's birth details.
              </p>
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
                  <div className="kl-plan-icon"><i className="fas fa-scroll"></i></div>
                  <h3>Baby Report</h3>
                  <p className="kl-plan-desc">Personalized Baby Astrology & Numerology Report with name insights</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount"><del className="kl-plan-amount">2,999</del> 1,100</span>
                </div>
                <ul className="kl-plan-includes">
                  <li><i className="fas fa-check"></i> Baby birth chart analysis</li>
                  <li><i className="fas fa-check"></i> Numerology analysis</li>
                  <li><i className="fas fa-check"></i> Future personality insights</li>
                </ul>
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
                  <div className="kl-plan-icon"><i className="fas fa-pen-fancy"></i></div>
                  <h3>Baby Report + Baby Name Suggestion + Chat</h3>
                  <p className="kl-plan-desc">Deeper clarity with name suggestions and one personal question</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount">5,100</span>
                </div>
                <ul className="kl-plan-includes">
                  <li><i className="fas fa-check"></i> Baby report</li>
                  <li><i className="fas fa-check"></i> Baby name suggestions (astrology & numerology)</li>
                  <li><i className="fas fa-check"></i> WhatsApp chat for 1 personal question</li>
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
                  <h3>Premium Baby Report + Name Suggestion + Consultation</h3>
                  <p className="kl-plan-desc">Complete guidance experience with Surbhi Gupta</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount">11,000</span>
                </div>
                <ul className="kl-plan-includes">
                  <li><i className="fas fa-check"></i> Baby report</li>
                  <li><i className="fas fa-check"></i> Baby name suggestions</li>
                  <li><i className="fas fa-check"></i> 30-Minute Call Consultation</li>
                  <li><i className="fas fa-check"></i> 30-Year Future Prediction for the Baby</li>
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
              <h4>Share Baby's Details</h4>
              <p>Birth information</p>
            </div>
            <div className="kl-step-arrow"><i className="fas fa-chevron-right"></i></div>
            <div className="kl-step">
              <div className="kl-step-num">2</div>
              <div className="kl-step-icon"><i className="fas fa-calculator"></i></div>
              <h4>We Analyze the Chart</h4>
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

          <div className="kl-id-grid">
            <div className="kl-id-block">
              <h3><i className="fas fa-clipboard-list"></i> Information Required</h3>
              <div className="kl-id-fields">
                {[
                  { icon: 'fas fa-baby', label: "Baby's Name", desc: 'If already decided' },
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
            <i className="fas fa-shield-alt"></i> Your information is kept strictly confidential and used only for report preparation.
          </p>
        </div>
      </section>

      {/* Section 7 — CTA */}
      <section className="kl-cta">
        <div className="kl-cta-overlay"></div>
        <div className="container position-relative text-center">
          <h2 className="kl-cta-title">Give Your Baby a Name Aligned With Destiny</h2>
          <p className="kl-cta-text">Choosing your baby's name is one of the most important decisions for parents. Through Surabhi Baby Report, discover a name that is not only beautiful but also aligned with your child's future energy and life path.</p>
          <div className="kl-cta-divider">
            <span></span><i className="fas fa-star"></i><span></span>
          </div>
          <p className="kl-cta-golden">Find the perfect name for your baby.</p>
          <a
            href="#plans"
            rel="noopener noreferrer"
            className="kl-cta-btn"
          >
            <i className="fas fa-baby"></i>
            Order Your Surabhi Baby Report Today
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

export default BabyReportPage;
