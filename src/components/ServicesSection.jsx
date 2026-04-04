import React from 'react';
import { Link } from 'react-router-dom';

const ServicesSection = () => {
  const services = [
    {
      title: "Surbhi Gupta Consultation",
      description: "Personalized guidance on life, love, career, business, and finances.",
      buttonText: "Book Now",
      buttonUrl: "/consultation",
      iconSrc: "src/assets/images/services/consultation-icon.png"
    },
    // {
    //   title: "Expert Astrologer Consultation",
    //   description: "Consult with Astrologer Surbhi Gupta for trusted guidance on love, career, business, and personal growth.",
    //   buttonText: "Book Now",
    //   iconSrc: "src/assets/images/services/universe.png"
    // },
    {
      title: "Surbhi Kundli",
      description: "Your personalized cosmic blueprint with accurate predictions.",
      buttonText: "Order Now",
      buttonUrl: "/kundli",
      iconSrc: "src/assets/images/services/scroll.png"
    },
    // {
    //   title: "Lal Kitab Report",
    //   description: "Powerful Lal Kitab remedies to attract success, prosperity, and positive energy in life.",
    //   buttonText: "Order Now",
    //   iconSrc: "src/assets/images/services/astrology.png"
    // },
    {
      title: "Numerology Report",
      description: "Get personalized name suggestions as per numerological explanation.",
      buttonText: "Order Now",
      buttonUrl: "/numerology-report",
      iconSrc: "src/assets/images/services/correction.png"
    },
    // {
    //   title: "Career Report",
    //   description: "Discover your true career potential and future opportunities.",
    //   buttonText: "Order Now",
    //   iconSrc: "src/assets/images/services/record.png"
    // },
    {
      title: "Couple Match Making",
      description: "Kundali Milan & Horoscope Matching for a successful marriage.",
      buttonText: "Order Now",
      buttonUrl: "/couple-kundli",
      iconSrc: "src/assets/images/services/couple.png"
    },
    // {
    //   title: "Fortune Report",
    //   description: "Align your destiny with cosmic energies and attract more success, money, and positivity.",
    //   buttonText: "Order Now",
    //   iconSrc: "src/assets/images/services/statistics.png"
    // },
    // {
    //   title: "Varshphal Report 2026",
    //   description: "Your yearly personalized prediction for the year 2026.",
    //   buttonText: "Order Now",
    //   iconSrc: "src/assets/images/services/dashboard.png"
    // },
    {
      title: "Kundli Pathshala Webinar",
      description: "Live Kundli Pathshala webinar with Astrologer Surbhi Gupta on Zoom.",
      buttonText: "Order Now",
      buttonUrl: "/webinar",
      iconSrc: "src/assets/images/services/drawing.png"
    },
    // {
    //   title: "Occult Gurukul",
    //   description: "Learn astrology and occult sciences with Surbhi Gupta.",
    //   buttonText: "Order Now",
    //   iconSrc: "src/assets/images/services/magic-ball.png"
    // },
    // {
    //   title: "Fortune Report Plus",
    //   description: "A deeper fortune report that reveals the bigger picture of your life.",
    //   buttonText: "Order Now",
    //   iconSrc: "src/assets/images/services/crystal-ball.png"
    // },
    // {
    //   title: "Finance Report",
    //   description: "Get your personalized finance insights for wealth and stability.",
    //   buttonText: "Order Now",
    //   iconSrc: "src/assets/images/services/report.png"
    // },
    {
      title: "Buy Gemstones",
      description: "Explore astrologically recommended gemstones for positive energy.",
      buttonText: "Order Now",
      buttonUrl: "/gemstones",
      iconSrc: "src/assets/images/services/gemstone.png"
    },
    // {
    //   title: "Our Courses",
    //   description: "Enroll in detailed courses on Astrology, Numerology, and Vastu Shastra.",
    //   buttonText: "Order Now",
    //   iconSrc: "src/assets/images/services/curriculum.png"
    // },
    {
      title: "Baby Name Report",
      description: "Get meaningful baby name suggestions based on numerology and astrology.",
      buttonText: "Order Now",
      buttonUrl: "/baby-report",
      iconSrc: "src/assets/images/services/id-card.png"
    }
  ];

  return (
    <section className="services-section">
      <div className="container">
        <h2 className="services-title head-title mb-5">OUR SERVICES</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <img src={service.iconSrc} alt={service.title} width="48" height="48" />
              </div>
              <Link to={service.buttonUrl} className="service-title">
                {service.title}
              </Link>
              <p className="service-description">{service.description}</p>
              <Link to={service.buttonUrl} className="service-button">
                {service.buttonText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
