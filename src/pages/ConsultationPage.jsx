import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CelebritySlider from "../components/CelebritySlider";
import TestimonialsSection from "../components/TestimonialsSection";

const ConsultationPage = () => {
  const lifeAreas = [
    {
      icon: "fas fa-briefcase",
      title: "Career",
      color: "#c0792a",
      paragraphs: [
        "Do you ever feel like you're working hard… yet success keeps slipping just out of reach? Like you're putting in the effort but the results never feel enough?",
        "Are you meant to stay on this path, or is life trying to guide you toward something new?",
        "Discover the work that truly aligns with your purpose, growth, and long-term stability.",
      ],
    },
    {
      icon: "fas fa-heart",
      title: "Love & Relationships",
      color: "#c0392b",
      paragraphs: [
        "Have you ever felt confused about your relationships… wondering why love sometimes feels beautiful but also heavy?",
        "Why do certain patterns keep repeating in your love life? Is the person you're with truly meant to walk this journey with you… or is life preparing you for something different?",
        "Understand what your stars reveal about love, connection, and lasting partnership.",
      ],
    },
    {
      icon: "fas fa-coins",
      title: "Money & Growth",
      color: "#27ae60",
      paragraphs: [
        "Do you sometimes wonder why money flows in… but never seems to stay? Why do financial struggles appear even when you try your best to move forward?",
        "Is this just a phase in your life… or is there something deeper influencing your financial path?",
        "Learn what your birth chart says about wealth, growth, and long-term prosperity.",
      ],
    },
    {
      icon: "fas fa-spa",
      title: "Health & Inner Peace",
      color: "#2980b9",
      paragraphs: [
        "Have you been feeling drained, restless, or constantly dealing with the same health or emotional struggles? Sometimes the body speaks when the mind feels overwhelmed.",
        "Is stress the real cause… or is there a deeper imbalance affecting your well-being?",
        "Discover the right time and path to restore balance, healing, and inner peace.",
      ],
    },
  ];

  return (
    <>
      <Header />

      {/* Hero Section — text right-aligned */}
      <section className="hero-section hero-section-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6"></div>
            <div className="col-lg-6">
              <div className="cslt-hero-content">
                <span className="cslt-hero-badge">
                  <i className="fas fa-star"></i> Personal Consultation
                </span>
                <h1 className="cslt-hero-title">
                  Transform Your Life with Cosmic Wisdom
                </h1>
                <p className="cslt-hero-sub">
                  One conversation that can change the direction of your destiny
                </p>
                <a
                  href="#plans"
                  rel="noopener noreferrer"
                  className="cslt-hero-btn"
                >
                  Book Now <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 — Consultation Overview */}
      <section className="cslt-ov strip-top strip-position white-strip">
        <div className="cslt-ov-orb cslt-ov-orb-1"></div>
        <div className="cslt-ov-orb cslt-ov-orb-2"></div>

        <div className="container position-relative">
          <div className="cslt-ov-header text-center">
            <div className="cslt-ov-mandala">
              <i className="fas fa-om"></i>
            </div>
            <h2 className="cslt-ov-quote">
              Sometimes, one meaningful conversation
              <br />
              can change the direction of your destiny.
            </h2>
            <p className="cslt-ov-sub">
              Connect with <strong>Surbhi Gupta</strong> — guiding lives through
              the wisdom of astrology for over 35 years.
            </p>
          </div>

          <div className="cslt-ov-grid">
            {/* Card 1 */}
            <div className="cslt-ov-box">
              <div className="cslt-ov-box-glow"></div>
              <div className="cslt-ov-box-top">
                <div className="cslt-ov-box-icon">
                  <i className="fas fa-user-friends"></i>
                </div>
                <div>
                  <h3>Face-to-Face Consultation</h3>
                  <span className="cslt-ov-box-with">with Surbhi Gupta</span>
                </div>
              </div>
              <div className="cslt-ov-box-price">
                <span className="cslt-ov-box-from">Starts at</span>
                <span className="cslt-ov-box-amount">&#8377;24,000/-</span>
              </div>
              <div className="cslt-ov-box-dur">
                <i className="fas fa-clock"></i> Duration: 60 minutes
              </div>
              <div className="cslt-ov-box-line"></div>
              <p className="cslt-ov-box-srv-label">Services Included</p>
              <div className="cslt-ov-box-services">
                <div className="cslt-ov-box-srv">
                  <i className="fas fa-star"></i>
                  <span>Astrology</span>
                </div>
                <div className="cslt-ov-box-srv">
                  <i className="fas fa-hand-sparkles"></i>
                  <span>Palmistry</span>
                </div>
                <div className="cslt-ov-box-srv">
                  <i className="fas fa-sort-numeric-up"></i>
                  <span>Numerology</span>
                </div>
                <div className="cslt-ov-box-srv">
                  <i className="fas fa-signature"></i>
                  <span>Signature Analysis</span>
                </div>
              </div>
              <a
                href="https://wa.me/message/KBWV25C7LJRYP1"
                target="_blank"
                rel="noopener noreferrer"
                className="cslt-ov-box-btn"
              >
                <i className="fab fa-whatsapp"></i> Book Now
              </a>
            </div>

            {/* Card 2 — Featured */}
            <div className="cslt-ov-box cslt-ov-box-gold">
              <div className="cslt-ov-box-ribbon">Same-Day Priority</div>
              <div className="cslt-ov-box-glow gold"></div>
              <div className="cslt-ov-box-top">
                <div className="cslt-ov-box-icon gold">
                  <i className="fas fa-bolt"></i>
                </div>
                <div>
                  <h3>Priority Consultation</h3>
                  <span className="cslt-ov-box-with">
                    Skip the wait — consult today
                  </span>
                </div>
              </div>
              <div className="cslt-ov-box-price">
                <span className="cslt-ov-box-amount">&#8377;51,000</span>
                <span className="cslt-ov-box-gst">+ 18% GST</span>
              </div>
              <div className="cslt-ov-box-dur">
                <i className="fas fa-rocket"></i> Fast-track your destiny
              </div>
              <div className="cslt-ov-box-line gold"></div>
              <p className="cslt-ov-box-srv-label">Services Included</p>
              <div className="cslt-ov-box-services">
                <div className="cslt-ov-box-srv">
                  <i className="fas fa-star"></i>
                  <span>Astrology</span>
                </div>
                <div className="cslt-ov-box-srv">
                  <i className="fas fa-hand-sparkles"></i>
                  <span>Palmistry</span>
                </div>
                <div className="cslt-ov-box-srv">
                  <i className="fas fa-sort-numeric-up"></i>
                  <span>Numerology</span>
                </div>
                <div className="cslt-ov-box-srv">
                  <i className="fas fa-signature"></i>
                  <span>Signature Analysis</span>
                </div>
              </div>
              <a
                href="https://wa.me/message/KBWV25C7LJRYP1"
                target="_blank"
                rel="noopener noreferrer"
                className="cslt-ov-box-btn gold"
              >
                <i className="fab fa-whatsapp"></i> Book Priority
              </a>
            </div>
          </div>

          <div className="cslt-ov-badges">
            <div className="cslt-ov-badge">
              <i className="fas fa-lock"></i> Private
            </div>
            <div className="cslt-ov-badge">
              <i className="fas fa-user-shield"></i> Confidential
            </div>
            <div className="cslt-ov-badge">
              <i className="fas fa-star"></i> Transformative
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Why People Wait */}
      <section className="cslt-why strip-top strip-position yellow-strip">
        <div className="container">
          <div className="cslt-why-header">
            <span className="cslt-why-label">The Surbhi Gupta Experience</span>
            <h2 className="section-title">
              Why People Wait Months to Speak to Her?
            </h2>
          </div>

          <div className="cslt-why-grid">
            <div className="cslt-why-card">
              <div className="cslt-why-number">01</div>
              <div className="cslt-why-icon-wrap">
                <i className="fas fa-om"></i>
              </div>
              <h4>Spiritual Wisdom. Precise Guidance.</h4>
              <p>
                Decades of deep study in Vedic Astrology, occult sciences, and
                karmic psychology come together to reveal insights that are
                clear, profound, and life-changing.
              </p>
            </div>

            <div className="cslt-why-card">
              <div className="cslt-why-number">02</div>
              <div className="cslt-why-icon-wrap">
                <i className="fas fa-eye"></i>
              </div>
              <h4>Truth Without Sugarcoating</h4>
              <p>
                Here, you won't receive vague promises or confusing predictions.
                You receive honest guidance, deep clarity, and the truth your
                soul is seeking.
              </p>
            </div>

            <div className="cslt-why-card">
              <div className="cslt-why-number">03</div>
              <div className="cslt-why-icon-wrap">
                <i className="fas fa-sun"></i>
              </div>
              <h4>One Session. A New Perspective.</h4>
              <p>
                Many arrive feeling lost or uncertain… and leave with a renewed
                sense of direction, purpose, and inner peace.
              </p>
            </div>

            <div className="cslt-why-card">
              <div className="cslt-why-number">04</div>
              <div className="cslt-why-icon-wrap">
                <i className="fas fa-hand-holding-heart"></i>
              </div>
              <h4>Remedies That Align Your Destiny</h4>
              <p>
                Every remedy is carefully drawn from your unique birth chart,
                aligned with your planetary energies to help restore balance and
                move your life forward.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Life Areas */}
      <section className="cslt-areas explore-more-section strip-top strip-position yellow-strip">
        <div className="cslt-areas-cosmos">
          <div className="cslt-cosmos-ring cslt-cosmos-ring-1"></div>
          <div className="cslt-cosmos-ring cslt-cosmos-ring-2"></div>
          <div className="cslt-cosmos-ring cslt-cosmos-ring-3"></div>
        </div>
        <img
          src="/src/assets/images/zodiac-sign.png"
          alt=""
          className="cslt-zodiac-spin"
        />

        <div className="container position-relative">
          <div className="cslt-areas-header text-center">
            <div className="cslt-areas-mandala">
              <i className="fas fa-om"></i>
            </div>
            <span className="cslt-areas-eyebrow">Vedic Life Reading</span>
            <h2 className="cslt-areas-heading">
              Discover What's Truly
              <br />
              Holding You Back
            </h2>
            <p className="cslt-areas-subtext">And Finally Break Free From It</p>
            <div className="cslt-areas-divider">
              <span></span>
              <i className="fas fa-star"></i>
              <span></span>
            </div>
          </div>

          <div className="row g-4">
            {lifeAreas.map((area, index) => (
              <div key={index} className="col-lg-6">
                <div
                  className="cslt-area-card"
                  style={{ "--area-color": area.color }}
                >
                  <div className="cslt-area-card-glow"></div>
                  <div className="cslt-area-card-header">
                    <div className="cslt-area-symbol">
                      <i className={area.icon}></i>
                    </div>
                    <div>
                      <h3 className="cslt-area-name">{area.title}</h3>
                    </div>
                  </div>
                  <div className="cslt-area-card-line"></div>
                  <div className="cslt-area-card-body">
                    {area.paragraphs.map((para, i) => (
                      <p
                        key={i}
                        className={
                          i === area.paragraphs.length - 1
                            ? "cslt-area-golden"
                            : ""
                        }
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Conversation CTA */}
      <section className="cslt-conversation">
        <div className="cslt-conversation-overlay"></div>
        <div className="container position-relative">
          <p className="cslt-conversation-text">
            When life feels uncertain, the right conversation can bring the
            clarity you've been searching for.
          </p>
          <a href="#plans" rel="noopener noreferrer" className="cslt-hero-btn">
            Book Now <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </section>

      {/* Section 5 — Choose Your Consultation */}
      <section
        className="cslt-plans strip-top strip-position brown-strip"
        id="plans"
      >
        <div className="container">
          <div className="text-center mb-5">
            <span className="cslt-plans-eyebrow">Choose Your Path</span>
            <h2 className="cslt-plans-heading">Consultation Plans</h2>
            <div className="cslt-areas-divider">
              <span></span>
              <i className="fas fa-star"></i>
              <span></span>
            </div>
          </div>

          <div className="row g-4 justify-content-center">
            {/* Call Consultation */}
            <div className="col-lg-4">
              <div className="cslt-plan-card">
                <div className="cslt-plan-ribbon">Popular</div>
                <div className="cslt-plan-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <h3 className="cslt-plan-title">Call Consultation</h3>
                <div className="cslt-plan-meta">
                  <span>
                    <i className="fas fa-clock"></i> 30 Minutes
                  </span>
                  <span className="cslt-plan-badge-normal">Normal</span>
                </div>
                <div className="cslt-plan-price">
                  <span className="cslt-plan-currency">&#8377;</span>
                  <span className="cslt-plan-amount">11,000</span>
                  <span className="cslt-plan-slash">/-</span>
                </div>
                <div className="cslt-plan-divider"></div>
                <p className="cslt-plan-includes-label">
                  <i className="fas fa-check-double"></i> What's Included
                </p>
                <ul className="cslt-plan-list">
                  <li>
                    <i className="fas fa-check"></i> In-depth chart-based life
                    analysis
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Clear direction for career,
                    health & personal growth
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Remedies aligned with your
                    planetary blueprint
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Hand written predictions &
                    remedies
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Numerology Consultation
                  </li>
                </ul>
                <a
                  href="https://wa.me/message/KBWV25C7LJRYP1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cslt-plan-btn"
                >
                  Book Now <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>

            {/* Video Consultation */}
            <div className="col-lg-4">
              <div className="cslt-plan-card cslt-plan-featured">
                <div className="cslt-plan-ribbon featured">Recommended</div>
                <div className="cslt-plan-icon">
                  <i className="fas fa-video"></i>
                </div>
                <h3 className="cslt-plan-title">Video Consultation</h3>
                <div className="cslt-plan-meta">
                  <span>
                    <i className="fas fa-clock"></i> 45 Minutes
                  </span>
                  <span className="cslt-plan-badge-normal">Normal</span>
                </div>
                <div className="cslt-plan-price">
                  <span className="cslt-plan-currency">&#8377;</span>
                  <span className="cslt-plan-amount">15,000</span>
                  <span className="cslt-plan-slash">/-</span>
                </div>
                <div className="cslt-plan-divider"></div>
                <p className="cslt-plan-includes-label">
                  <i className="fas fa-check-double"></i> What's Included
                </p>
                <ul className="cslt-plan-list">
                  <li>
                    <i className="fas fa-check"></i> In-depth chart-based life
                    analysis
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Clear direction for career,
                    health & personal growth
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Remedies aligned with your
                    planetary blueprint
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Hand written predictions &
                    remedies
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Palm Reading
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Signature Analysis
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Face Reading
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Numerology Consultation
                  </li>
                </ul>
                <a
                  href="https://wa.me/message/KBWV25C7LJRYP1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cslt-plan-btn"
                >
                  Book Now <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>

            {/* Face to Face */}
            <div className="col-lg-4">
              <div className="cslt-plan-card cslt-plan-premium">
                <div className="cslt-plan-ribbon premium">Premium</div>
                <div className="cslt-plan-icon">
                  <i className="fas fa-user-friends"></i>
                </div>
                <h3 className="cslt-plan-title">Face to Face</h3>
                <div className="cslt-plan-meta">
                  <span>
                    <i className="fas fa-clock"></i> 60 Minutes
                  </span>
                  <span>
                    <i className="fas fa-map-marker-alt"></i> In Person
                  </span>
                </div>
                <div className="cslt-plan-price">
                  <span className="cslt-plan-currency">&#8377;</span>
                  <span className="cslt-plan-amount">24,000</span>
                  <span className="cslt-plan-slash">/-</span>
                </div>
                <div className="cslt-plan-divider"></div>
                <p className="cslt-plan-includes-label">
                  <i className="fas fa-check-double"></i> What's Included
                </p>
                <ul className="cslt-plan-list">
                  <li>
                    <i className="fas fa-check"></i> One-on-one personal
                    guidance
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Kundli checked & explained
                    in person
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Palm Reading & Signature
                    Analysis
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Remedies & energy solutions
                    shared instantly
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Face Reading & Numerology
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Hand written predictions &
                    remedies
                  </li>
                  <li>
                    <i className="fas fa-check"></i> Ask anything that is
                    troubling you
                  </li>
                </ul>
                <a
                  href="https://wa.me/message/KBWV25C7LJRYP1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cslt-plan-btn premium"
                >
                  Book Now <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>

          <p className="cslt-plans-note text-center mt-4">
            <i className="fas fa-info-circle"></i> Pick your preferred Audio or
            Video Call type at the checkout.
          </p>
        </div>
      </section>

      {/* Section 6 Celebrity Swiper Slider */}
      <CelebritySlider />

      {/* Section 7 — Important Notes */}
      <section className="cslt-info strip-top strip-position brown-strip">
        <div className="container">
          <div className="cslt-info-wrap">
            <div className="cslt-info-left">
              <div className="cslt-info-sticky">
                <span className="cslt-info-label">
                  <i className="fas fa-bell"></i> Before You Book
                </span>
                <h2 className="cslt-info-title">Important Notes</h2>
                <p className="cslt-info-desc">
                  Please read these details carefully before scheduling your
                  consultation.
                </p>
                <div className="cslt-info-stamp">
                  <i className="fas fa-shield-alt"></i>
                </div>
              </div>
            </div>
            <div className="cslt-info-right">
              <div className="cslt-info-card">
                <div className="cslt-info-card-icon">
                  <i className="fas fa-calendar-check"></i>
                </div>
                <div className="cslt-info-card-content">
                  <h4>Appointment Scheduling</h4>
                  <p>
                    Once your booking is confirmed, you will be allotted the
                    next available consultation slot with Surbhi Ji. In rare
                    cases, if a change is required due to her schedule, your
                    session will remain a priority and you will be given the
                    closest available time.
                  </p>
                </div>
              </div>
              <div className="cslt-info-card">
                <div className="cslt-info-card-icon">
                  <i className="fas fa-hourglass-half"></i>
                </div>
                <div className="cslt-info-card-content">
                  <h4>Consultation Timeline</h4>
                  <p>
                    Your session will usually be scheduled within{" "}
                    <strong>7–10 days</strong> after the booking is completed.
                  </p>
                </div>
              </div>
              <div className="cslt-info-card cslt-info-card-hindi">
                <div className="cslt-info-card-icon">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="cslt-info-card-content">
                  <h4>प्रतीक्षा समय</h4>
                  <p>
                    बुकिंग कन्फर्म होने के बाद आपकी कॉल आमतौर पर{" "}
                    <strong>7 से 10 दिनों</strong> के भीतर शेड्यूल कर दी जाती
                    है। यदि किसी कारणवश समय में बदलाव करना पड़े, तो आपको सबसे
                    नज़दीकी उपलब्ध स्लॉट दिया जाएगा।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      <Footer />
    </>
  );
};

export default ConsultationPage;
