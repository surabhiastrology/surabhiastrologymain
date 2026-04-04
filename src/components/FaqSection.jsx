import React, { useState } from 'react';

const faqs = [
  {
    icon: 'fas fa-hand-sparkles',
    question: 'What services does Surbhi A Gupta offer?',
    answer:
      'Surbhi A Gupta offers a wide range of services including Palmistry, Numerology, Signature Analysis, Vaastu Shastra, Horoscope readings, Pyramid Therapy, and Baby Name suggestions based on astrological calculations.',
  },
  {
    icon: 'fas fa-star',
    question: 'How accurate are astrological predictions?',
    answer:
      `With over 35 years of experience, Surbhi's predictions are grounded in deep knowledge of Vedic astrology, palmistry, and numerology. Each reading is cross-verified through multiple disciplines to ensure accuracy and reliability.`,
  },
  {
    icon: 'fab fa-whatsapp',
    question: 'Can I book a consultation online or via WhatsApp?',
    answer:
      'Yes, consultations are available via WhatsApp. You can send a message directly through the WhatsApp button on this website to book an appointment. Sessions are available in English and Hindi.',
  },
  {
    icon: 'fas fa-globe',
    question: 'What information do I need for a horoscope reading?',
    answer:
      'For a Vedic horoscope reading, you need to provide your date of birth, exact time of birth, and place of birth. This allows accurate calculation of your birth chart and planetary positions.',
  },
  {
    icon: 'fas fa-calculator',
    question: 'How does Numerology work?',
    answer:
      'Numerology studies the mystical relationship between numbers and life events. By analysing your birth date and name, Surbhi derives your Life Path, Destiny, and Soul Urge numbers, revealing your strengths, challenges, and purpose.',
  }
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section strip-top strip-position white-strip strip-position-before strip-bottom-before white-strip-before">
      {/* decorative orbs */}
      <div className="faq-orb faq-orb-1" />
      <div className="faq-orb faq-orb-2" />

      <div className="container">
        <div className="row align-items-start g-5">

          {/* LEFT — sticky heading */}
          <div className="col-lg-4">
            <div className="faq-heading-block">
              <span className="faq-label">✦ Ask Us Anything ✦</span>
              <h2 className="faq-main-title">
                Frequently<br /> Asked <br />Questions
              </h2>
              <p className="faq-sub">
                Everything you need to know about our astrological services and spiritual consultations.
              </p>
              <div className="faq-divider" />
              <div className="faq-stat-row">
                <div className="faq-stat">
                  <span className="faq-stat-num">35+</span>
                  <span className="faq-stat-lbl">Years Experience</span>
                </div>
                <div className="faq-stat">
                  <span className="faq-stat-num">100k+</span>
                  <span className="faq-stat-lbl">Happy Clients</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — accordion */}
          <div className="col-lg-8">
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`faq-item${openIndex === index ? ' faq-open' : ''}`}
                >
                  <button
                    className="faq-question"
                    onClick={() => toggle(index)}
                    aria-expanded={openIndex === index}
                  >
                    <span className="faq-q-icon">
                      <i className={faq.icon} />
                    </span>
                    <span className="faq-q-text">{faq.question}</span>
                    <span className="faq-toggle">
                      <i className={`fas fa-chevron-${openIndex === index ? 'up' : 'down'}`} />
                    </span>
                  </button>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FaqSection;
