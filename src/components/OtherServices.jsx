import React from 'react';
import { Link } from 'react-router-dom';

const OtherServicesSection = () => {
  const services = [
    {
      title: "Horoscopes",
      description: "Get detailed daily, weekly, and monthly horoscope predictions based on your zodiac sign to guide your decisions and life path.",
      buttonText: "View Horoscopes",
      iconClass: "fas fa-star-half-alt",
      linkUrl: "/horoscopes",
    },
    {
      title: "Numerology",
      description: "Discover the power of numbers in your life through detailed numerology analysis and unlock your hidden potential and destiny.",
      buttonText: "Explore Numerology",
      iconClass: "fas fa-calculator",
      linkUrl: "/numerology",
    },
    {
      title: "Signature",
      description: "Analyze your signature to understand your personality traits and learn how signature changes can transform your life.",
      buttonText: "Signature Analysis",
      iconClass: "fas fa-signature",
      linkUrl: "/signature",
    },
    {
      title: "Vaastu Tips",
      description: "Get expert Vaastu consultation for your home and office to create harmony, prosperity, and positive energy flow.",
      buttonText: "Vaastu Guidance",
      iconClass: "fas fa-home",
      linkUrl: "/vaastu",
    },
    {
      title: "Baby Name",
      description: "Find the perfect name for your baby based on astrological calculations and numerology to ensure a blessed future.",
      buttonText: "Find Baby Names",
      iconClass: "fas fa-baby",
      linkUrl: "/baby-name",
    },
    {
      title: "Pyramid Therapy",
      description: "Experience the healing power of pyramid therapy for physical, mental, and spiritual well-being through ancient geometric wisdom.",
      buttonText: "Learn More",
      iconClass: "fas fa-shapes",
      linkUrl: "/pyramid-therapy",
      iconSrc: "src/assets/images/services/consultation-icon.png"
    }

  ];

  return (
    <section className="other-services-section">
      <div className="container">
        <h2 className="services-title head-title mb-5">Spiritual Guidance</h2>
        <div className="row g-4">
          {services.map((service, index) => (
            <div key={index} className="col-sm-6 col-lg-4">
            <div className="service-card">
              <div className="service-icon-wrapper">
                <i className={service.iconClass}></i>
              </div>
              <Link to={service.linkUrl}>
                <h3>{service.title}</h3>
              </Link>
              <p>{service.description}</p>
              <Link to={service.linkUrl} className="service-button">
                  <span>{service.buttonText}</span>
                  <i className="fas fa-arrow-right"></i>
                </Link>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OtherServicesSection;
