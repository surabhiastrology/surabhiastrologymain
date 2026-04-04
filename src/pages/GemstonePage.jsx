import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TestimonialsSection from "../components/TestimonialsSection";
import ZodiacSlider from "../components/ZodiacSlider";

const GemstonePage = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-6 couple-kundli-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6"></div>
            <div className="col-lg-6">
              <div className="cslt-hero-content">
                <span className="cslt-hero-badge">
                  <i className="fas fa-gem"></i> Astrological Gemstones
                </span>
                <h1 className="cslt-hero-title">Surabhi Gemstones</h1>
                <p className="cslt-hero-sub">
                  Align your energy with the power of the right gemstone, guided
                  by Vedic Astrology
                </p>
                <a
                  href="https://wa.me/message/KBWV25C7LJRYP1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cslt-hero-btn"
                >
                  Discover Your Gemstone <i className="fas fa-arrow-right"></i>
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
                <h2 className="kl-author-title">
                  Align Your Energy with <span>the Right Gemstone</span>
                </h2>
                <div className="kl-author-line"></div>
                <p>
                  For centuries, gemstones have been used in Vedic astrology to
                  balance planetary energies and support{" "}
                  <strong>success, prosperity, and inner stability.</strong>
                </p>
                <p>
                  For the first time, <strong>Surbhi Gupta</strong>, with 35
                  years of experience in astrology and spiritual sciences, is
                  introducing carefully selected gemstones based on astrological
                  guidance.
                </p>
                <p>
                  Each gemstone is recommended only after analyzing your birth
                  chart, ensuring that the stone you wear is{" "}
                  <strong>
                    aligned with your planetary energies and life path.
                  </strong>
                </p>
                <p>
                  <strong>
                    This is not just about wearing a beautiful stone — it is
                    about wearing a cosmic remedy that supports your destiny.
                  </strong>
                </p>
                <a
                  href="https://wa.me/message/KBWV25C7LJRYP1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kl-author-btn"
                >
                  <i className="fas fa-gem"></i> Get Your Recommendation{" "}
                  <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Why Gemstones Matter */}
      <section className="gm-matter strip-top strip-position white-strip">
        <img
          src="/src/assets/images/zodiac-sign.png"
          alt=""
          className="wb-why2-zodiac wb-why2-zodiac-l"
        />
        <img
          src="/src/assets/images/zodiac-sign.png"
          alt=""
          className="wb-why2-zodiac wb-why2-zodiac-r"
        />
        <div className="container position-relative">
          <div className="row align-items-center">
            <div className="col-lg-5 mb-4 mb-lg-0">
              <div className="gm-matter-left">
                <div className="gm-matter-mandala">
                  <i className="fas fa-gem"></i>
                </div>
                <h2 className="gm-matter-title">
                  Why Gemstones Matter in Astrology
                </h2>
                <p className="gm-matter-desc">
                  In Vedic astrology, each gemstone is connected to a specific
                  planet. When worn correctly, gemstones are believed to
                  strengthen beneficial planetary influences and balance
                  challenging energies.
                </p>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="gm-matter-sub">
                The right gemstone can help bring:
              </div>
              <div className="row g-3">
                {[
                  {
                    icon: "fas fa-briefcase",
                    text: "Career growth and opportunities",
                  },
                  {
                    icon: "fas fa-coins",
                    text: "Financial stability and prosperity",
                  },
                  {
                    icon: "fas fa-brain",
                    text: "Emotional balance and mental clarity",
                  },
                  {
                    icon: "fas fa-crown",
                    text: "Confidence and leadership energy",
                  },
                  {
                    icon: "fas fa-shield-alt",
                    text: "Protection from negative influences",
                  },
                ].map((item, i) => (
                  <div key={i} className="col-md-6">
                    <div className="gm-matter-item">
                      <div className="gm-matter-item-icon">
                        <i className={item.icon}></i>
                      </div>
                      <span>{item.text}</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="gm-matter-note">
                However, not every gemstone suits every person, which is why
                proper astrological guidance is essential before wearing one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Gemstones List */}
      <section className="gm-stones strip-top strip-position brown-strip">
        <div className="container">
          <div className="text-center mb-5">
            <span className="gm-stones-label">Based on Your Birth Chart</span>
            <h2 className="gm-stones-title">
              Gemstones Recommended by Surbhi Gupta
            </h2>
            <p className="gm-stones-sub">
              Powerful gemstones selected for your unique planetary chart and
              life goals
            </p>
          </div>

          <div className="gm-stones-grid">
            {[
              {
                img: "ruby-stone.png",
                name: "Ruby",
                hindi: "Manik",
                color: "#c0392b",
                planet: "Sun",
                desc: "Strengthens confidence, leadership, and personal power.",
              },
              {
                img: "yellow-sapphire.png",
                name: "Yellow Sapphire",
                hindi: "Pukhraj",
                color: "#d4a017",
                planet: "Jupiter",
                desc: "Associated with prosperity, wisdom, and career growth.",
              },
              {
                img: "blue-sapphire.png",
                name: "Blue Sapphire",
                hindi: "Neelam",
                color: "#2c3e8c",
                planet: "Saturn",
                desc: "Known for discipline, success, and financial stability.",
              },
              {
                img: "emerald-stone.png",
                name: "Emerald",
                hindi: "Panna",
                color: "#27ae60",
                planet: "Mercury",
                desc: "Enhances communication, intelligence, and creativity.",
              },
              {
                img: "pearl.png",
                name: "Pearl",
                hindi: "Moti",
                color: "#bdc3c7",
                planet: "Moon",
                desc: "Supports emotional balance, peace, and intuition.",
              },
            ].map((stone, i) => (
              <div
                key={i}
                className="gm-stone-card"
                style={{ "--stone-color": stone.color }}
              >
                <div className="gm-stone-img-wrap">
                  <div className="gm-stone-glow"></div>
                  <img
                    src={`src/assets/images/gemstone/${stone.img}`}
                    alt={stone.name}
                    className="gm-stone-img"
                  />
                </div>
                <div className="gm-stone-info">
                  <div className="gm-stone-planet">
                    <i className="fas fa-globe"></i> {stone.planet}
                  </div>
                  <h4>
                    {stone.name} <span>({stone.hindi})</span>
                  </h4>
                  <p>{stone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — What Makes Different */}
      <section className="gm-diff strip-top strip-position yellow-strip">
        <div className="container">
          <div className="text-center mb-4">
            <span
              className="kl-reveals-eyebrow"
              style={{ color: "var(--accent-color)" }}
            >
              The Surabhi Difference
            </span>
            <h2 className="gm-diff-title">
              What Makes Surabhi Gemstones Different
            </h2>
          </div>

          <div className="row g-4">
            {[
              {
                icon: "fas fa-chart-pie",
                title: "Astrological Guidance",
                text: "Every gemstone recommendation is based on detailed horoscope analysis.",
              },
              {
                icon: "fas fa-award",
                title: "35 Years of Experience",
                text: "Surbhi Gupta's decades of experience help ensure each gemstone is aligned with your chart.",
              },
              {
                icon: "fas fa-fingerprint",
                title: "Personalized Remedy",
                text: "No generic recommendations — every gemstone is chosen specifically for your planetary energies.",
              },
              {
                icon: "fas fa-certificate",
                title: "Authentic & Certified",
                text: "Gemstones are carefully sourced and verified to ensure authenticity and quality.",
              },
            ].map((item, i) => (
              <div key={i} className="col-lg-3 col-md-6">
                <div className="gm-diff-card">
                  <div className="gm-diff-card-icon">
                    <i className={item.icon}></i>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — How It Works */}
      <section className="kl-id-sec strip-top strip-position white-strip strip-position-before strip-bottom-before white-strip-before">
        <div className="container">
          <div className="text-center mb-5">
            <span className="kl-reveals-eyebrow">Simple Process</span>
            <h2 className="kl-reveals-heading">How It Works</h2>
            <div className="cslt-areas-divider">
              <span></span>
              <i className="fas fa-star"></i>
              <span></span>
            </div>
          </div>

          <div className="kl-steps mb-3">
            <div className="kl-step">
              <div className="kl-step-num">1</div>
              <div className="kl-step-icon">
                <i className="fas fa-file-alt"></i>
              </div>
              <h4>Share Your Details</h4>
              <p>Name, DOB, Time & Place</p>
            </div>
            <div className="kl-step-arrow">
              <i className="fas fa-chevron-right"></i>
            </div>
            <div className="kl-step">
              <div className="kl-step-num">2</div>
              <div className="kl-step-icon">
                <i className="fas fa-search"></i>
              </div>
              <h4>Chart Analysis</h4>
              <p>By Surbhi Gupta</p>
            </div>
            <div className="kl-step-arrow">
              <i className="fas fa-chevron-right"></i>
            </div>
            <div className="kl-step">
              <div className="kl-step-num">3</div>
              <div className="kl-step-icon">
                <i className="fas fa-gem"></i>
              </div>
              <h4>Gemstone Recommended</h4>
              <p>Matched to your chart</p>
            </div>
            <div className="kl-step-arrow">
              <i className="fas fa-chevron-right"></i>
            </div>
            <div className="kl-step">
              <div className="kl-step-num">4</div>
              <div className="kl-step-icon">
                <i className="fas fa-paper-plane"></i>
              </div>
              <h4>Delivered with Guidance</h4>
              <p>How to wear it properly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Why Right Gemstone */}
      <section className="gm-right strip-bottom strip-position brown-strip">
        <div className="container">
          <div className="gm-right-wrap">
            <div className="gm-right-left">
              <div className="gm-right-icon">
                <i className="fas fa-gem"></i>
              </div>
              <h2 className="gm-right-title">Why the Right Gemstone Matters</h2>
            </div>
            <div className="gm-right-center"></div>
            <div className="gm-right-right">
              <div className="gm-right-card gm-right-card-good">
                <div className="gm-right-card-badge good">
                  <i className="fas fa-check"></i> Right Gemstone
                </div>
                <p>
                  When aligned with the right planet in your chart, a gemstone
                  acts like an <strong>energy amplifier</strong> — supporting
                  positive outcomes in career, health, and relationships.
                </p>
              </div>
              <div className="gm-right-card gm-right-card-bad">
                <div className="gm-right-card-badge bad">
                  <i className="fas fa-times"></i> Wrong Gemstone
                </div>
                <p>
                  Wearing the wrong gemstone may{" "}
                  <strong>not produce the desired results</strong>, which is why
                  expert guidance is important before choosing one.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 — CTA */}
      <section className="kl-cta">
        <div className="kl-cta-overlay"></div>
        <div className="container position-relative text-center">
          <h2 className="kl-cta-title">
            Experience the Power of Astrological Gemstones
          </h2>
          <p className="kl-cta-text">
            For the first time, Surbhi Gupta is bringing her expertise in
            astrology and planetary remedies into carefully recommended
            gemstones. Each stone is selected with the intention of helping you
            align with the energies that support your growth, stability, and
            success.
          </p>
          <div className="kl-cta-divider">
            <span></span>
            <i className="fas fa-star"></i>
            <span></span>
          </div>
          <p className="kl-cta-golden">
            Wear the gemstone that aligns with your destiny.
          </p>
          <a
            href="https://wa.me/message/KBWV25C7LJRYP1"
            target="_blank"
            rel="noopener noreferrer"
            className="kl-cta-btn"
          >
            <i className="fas fa-gem"></i>
            Discover Your Recommended Gemstone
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

export default GemstonePage;
