import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TestimonialsSection from '../components/TestimonialsSection';

const CoupleKundliPage = () => {
  return (
    <div className="ck-love">
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-6 couple-kundli-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6"></div>
            <div className="col-lg-6">
              <div className="cslt-hero-content">
                <span className="cslt-hero-badge">
                  <i className="fas fa-heart"></i> Couple Compatibility Report
                </span>
                <h1 className="cslt-hero-title">Couple Kundli Match Making</h1>
                <p className="cslt-hero-sub">Discover compatibility, clarity & the future of your relationship through Vedic Astrology</p>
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

      {/* Section 1 — Intro */}
      <section className="ck-intro strip-top strip-position yellow-strip">
        <div className="ck-intro-overlay"></div>
        <div className="container position-relative">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="ck-intro-left">
                <span className="ck-intro-badge"><i className="fas fa-heart"></i> Couple Compatibility</span>
                <h2 className="ck-intro-title">Surabhi Couple Kundli Match Making</h2>
                <p className="ck-intro-sub">Discover Compatibility, Clarity & the Future of Your Relationship</p>
                <div className="ck-intro-line"></div>
                <p>For the first time, the astrological insights of <strong>Surbhi Gupta</strong>, with 35 years of experience in Vedic Astrology, are being offered through a detailed Couple Kundli Match Making Report.</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="ck-intro-right">
                <div className="ck-intro-card">
                  <div className="ck-intro-card-icon"><i className="fas fa-heart"></i></div>
                  <p className="ck-intro-card-highlight">Marriage and relationships are not just about emotions — they are also influenced by planetary alignments, karmic connections, and compatibility between two birth charts.</p>
                </div>
                <p>Through Surabhi Couple Kundli Match Making, both partners' birth charts are carefully analyzed to reveal the <strong>strengths, challenges, and long-term compatibility</strong> of the relationship.</p>
                <p>This report helps couples understand how their energies align and how to build a <strong>stronger, more harmonious future together.</strong></p>
                <a href="#plans" rel="noopener noreferrer" className="ck-intro-btn">
                  <i className="fas fa-heart"></i> Order Your Couple Kundli <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — What the Report Reveals */}
      <section className="kl-reveals strip-top strip-position white-strip">
        <div className="kl-reveals-orb"></div>
        <div className="container position-relative">
          <div className="text-center mb-5">
            <span className="kl-reveals-eyebrow">Your Compatibility Report</span>
            <h2 className="kl-reveals-heading">What the Couple Kundli Report Reveals</h2>
            <div className="cslt-areas-divider">
              <span></span><i className="fas fa-star"></i><span></span>
            </div>
          </div>

          <div className="row g-4 justify-content-center">
            {[
              { icon: 'fas fa-heart', title: 'Emotional & Relationship Compatibility', color: '#c0392b', text: 'Understand how both partners connect emotionally and mentally.' },
              { icon: 'fas fa-ring', title: 'Marriage Compatibility', color: '#c0792a', text: 'Astrological analysis of long-term compatibility and harmony.' },
              { icon: 'fas fa-sun', title: 'Strengths of the Relationship', color: '#27ae60', text: 'Discover the positive planetary alignments supporting your bond.' },
              { icon: 'fas fa-exclamation-triangle', title: 'Challenges & Conflict Areas', color: '#e67e22', text: 'Identify potential differences and patterns that may create misunderstandings.' },
              { icon: 'fas fa-hands-helping', title: 'Guidance for a Stronger Relationship', color: '#2980b9', text: 'Astrological insights to help couples create balance, understanding, and stability.' },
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
        </div>
      </section>

      {/* Section 3 — Prepared By */}
      <section className="kl-author strip-top strip-position brown-strip">
        <div className="container">
          <div className="row">
            <div className="col-lg-5"></div>
            <div className="col-lg-7">
              <div className="kl-author-content">
                <h2 className="kl-author-title">Prepared by <span>Surbhi Gupta</span></h2>
                <div className="kl-author-line"></div>
                <p>With over <strong>35 years of experience</strong>, Surbhi Gupta has helped countless individuals and couples understand their relationships through astrology.</p>
                <p>For the first time, her matchmaking and compatibility insights are available through a structured <strong>Couple Kundli Match Making Report</strong>, allowing couples to gain clarity about their future together.</p>
                <p>Whether you are planning marriage, exploring a relationship, or facing challenges, this report helps you understand the <strong>deeper dynamics between both charts.</strong></p>
                <a href="#plans" rel="noopener noreferrer" className="kl-author-btn">
                  <i className="fas fa-heart"></i> Get Your Compatibility Report <i className="fas fa-arrow-right"></i>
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
            <h2 className="kl-reveals-heading">Choose Your Couple Kundli Service</h2>
            <div className="cslt-areas-divider">
              <span></span><i className="fas fa-star"></i><span></span>
            </div>
          </div>

          <div className="row g-4 justify-content-center">
            {/* Plan 1 */}
            <div className="col-lg-3 col-md-6">
              <div className="kl-plan">
                <div className="kl-plan-header">
                  <div className="kl-plan-icon"><i className="fas fa-scroll"></i></div>
                  <h3>Couple Kundli Match Making Report</h3>
                  <p className="kl-plan-desc">Detailed compatibility report based on both partners' birth charts</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount"><del className='kl-plan-amount'>2,999</del> 1,100</span>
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
            <div className="col-lg-3 col-md-6">
              <div className="kl-plan kl-plan-featured">
                <div className="kl-plan-ribbon">Most Popular</div>
                <div className="kl-plan-header">
                  <div className="kl-plan-icon"><i className="fas fa-comments"></i></div>
                  <h3>Couple Kundli + Personal Question</h3>
                  <p className="kl-plan-desc">Compatibility report + ask one personal question via WhatsApp</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount"><del className='kl-plan-amount'>5,100</del> 3,300</span>
                </div>
                <ul className="kl-plan-includes">
                  <li><i className="fas fa-check"></i> Couple Kundli Match Making Report</li>
                  <li><i className="fas fa-check"></i> WhatsApp Chat for 1 Personal Question</li>
                </ul>
                <a href="https://wa.me/message/KBWV25C7LJRYP1" target="_blank" rel="noopener noreferrer" className="kl-plan-btn">
                  Order Now <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>

            {/* Plan 3 */}
            <div className="col-lg-3 col-md-6">
              <div className="kl-plan kl-plan-premium">
                <div className="kl-plan-ribbon premium">Premium</div>
                <div className="kl-plan-header">
                  <div className="kl-plan-icon"><i className="fas fa-phone"></i></div>
                  <h3>Couple Kundli + Call Consultation</h3>
                  <p className="kl-plan-desc">Deeper clarity through a personal consultation call</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount">11,000</span>
                </div>
                <ul className="kl-plan-includes">
                  <li><i className="fas fa-check"></i> Couple Kundli Match Making Report</li>
                  <li><i className="fas fa-check"></i> On-Call Consultation</li>
                </ul>
                <a href="https://wa.me/message/KBWV25C7LJRYP1" target="_blank" rel="noopener noreferrer" className="kl-plan-btn gold">
                  Order Now <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>

            {/* Plan 4 */}
            <div className="col-lg-3 col-md-6">
              <div className="kl-plan kl-plan-premium">
                <div className="kl-plan-ribbon premium">Exclusive</div>
                <div className="kl-plan-header">
                  <div className="kl-plan-icon"><i className="fas fa-video"></i></div>
                  <h3>Couple Consultation (Call Only)</h3>
                  <p className="kl-plan-desc">Directly discuss your relationship concerns with Surbhi Gupta</p>
                </div>
                <div className="kl-plan-price">
                  <span className="kl-plan-rupee">&#8377;</span>
                  <span className="kl-plan-amount">15,000</span>
                </div>
                <ul className="kl-plan-includes">
                  <li><i className="fas fa-check"></i> 45-Minute Call Consultation</li>
                  <li><i className="fas fa-check"></i> Direct guidance from Surbhi Gupta</li>
                </ul>
                <a href="https://wa.me/message/KBWV25C7LJRYP1" target="_blank" rel="noopener noreferrer" className="kl-plan-btn gold">
                  Book Now <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — Info Required + Delivery */}
      <section className="kl-id-sec strip-top strip-position white-strip strip-position-before strip-bottom-before white-strip-before">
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
              <div className="kl-step-icon"><i className="fas fa-users"></i></div>
              <h4>Share Both Partners' Details</h4>
              <p>Birth information for both</p>
            </div>
            <div className="kl-step-arrow"><i className="fas fa-chevron-right"></i></div>
            <div className="kl-step">
              <div className="kl-step-num">2</div>
              <div className="kl-step-icon"><i className="fas fa-scroll"></i></div>
              <h4>We Analyze Compatibility</h4>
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
              <h3><i className="fas fa-clipboard-list"></i> Details Required (Both Partners)</h3>
              <div className="kl-id-fields">
                {[
                  { icon: 'fas fa-user', label: 'Full Name', desc: 'For both partners' },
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
            <i className="fas fa-shield-alt"></i> Your information is kept strictly confidential and used only for compatibility analysis.
          </p>
        </div>
      </section>

      {/* Section 6 — CTA */}
      <section className="kl-cta">
        <div className="kl-cta-overlay"></div>
        <div className="container position-relative text-center">
          <h2 className="kl-cta-title">Understand Your Relationship Through the Stars</h2>
          <p className="kl-cta-text">Every relationship carries a unique energy. Through Surabhi Couple Kundli Match Making, discover the astrological insights that can help you strengthen your bond, resolve misunderstandings, and build a more harmonious future together.</p>
          <div className="kl-cta-divider">
            <span></span><i className="fas fa-star"></i><span></span>
          </div>
          <p className="kl-cta-golden">Understand your compatibility. Strengthen your relationship.</p>
          <a
            href="#plans"
            rel="noopener noreferrer"
            className="kl-cta-btn"
          >
            <i className="fas fa-heart"></i>
            Order Your Couple Kundli Report Today
            <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </section>

       {/* Testimonials Section */}
      <TestimonialsSection />

      <Footer />
    </div>
  );
};

export default CoupleKundliPage;
