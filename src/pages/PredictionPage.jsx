import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PredictionPage = () => {

  const predictions = [
    // PM Modi Predictions (2006)
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006.jpg", title: "PM Modi Prediction", date: "2006" },
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006-0.jpg", title: "PM Modi Prediction", date: "2006" },
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006-1.jpg", title: "PM Modi Prediction", date: "2006" },
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006-2.jpg", title: "PM Modi Prediction", date: "2006" },
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006-3.jpg", title: "PM Modi Prediction", date: "2006" },
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006-4.jpg", title: "PM Modi Prediction", date: "2006" },
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006-5.jpg", title: "PM Modi Prediction", date: "2006" },
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006-6.jpg", title: "PM Modi Prediction", date: "2006" },
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006-7.jpg", title: "PM Modi Prediction", date: "2006" },
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006-8.jpg", title: "PM Modi Prediction", date: "2006" },
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006-10.jpg", title: "PM Modi Prediction", date: "2006" },
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006-11.jpg", title: "PM Modi Prediction", date: "2006" },
    { image: "../src/assets/images/predictions/pm-modi-prediction-2006-12.jpg", title: "PM Modi Prediction", date: "2006" },
    // Political Predictions
    { image: "../src/assets/images/predictions/jaipur-mayur-prediction-2016.jpg", title: "Jaipur Mayur Prediction", date: "2016" },
    { image: "../src/assets/images/predictions/usa-president-prediction-2016.jpg", title: "USA President Prediction", date: "2016" },
    { image: "../src/assets/images/predictions/president-prediction-2017.jpg", title: "President Prediction", date: "2017" },
    { image: "../src/assets/images/predictions/predictions-2018.jpg", title: "Astrology Predictions", date: "2018" },
    { image: "../src/assets/images/predictions/bjp-up-win-prediction.png", title: "BJP Won in UP Prediction", date: "" },
    { image: "../src/assets/images/predictions/gujarat-prediction.jpg", title: "Gujarat Prediction", date: "" },
    { image: "../src/assets/images/predictions/gujarat-election-prediction.jpg", title: "Gujarat Election Prediction", date: "" },
    { image: "../src/assets/images/predictions/up-chief-minister-prediction.jpg", title: "UP Chief Minister Prediction", date: "" },
    { image: "../src/assets/images/predictions/signature-future-teller-2006.jpg", title: "Signature Future Teller", date: "2006" },
    // Media & Appearances
    { image: "../src/assets/images/predictions/interview-about-astrology.jpg", title: "Interview About Astrology", date: "" },
    { image: "../src/assets/images/predictions/magic-of-numbers.jpg", title: "Magic of Numbers", date: "" },
    { image: "../src/assets/images/predictions/magic-of-numbers-1.jpg", title: "Magic of Numbers", date: "" },
    { image: "../src/assets/images/predictions/magic-of-numbers-2.jpg", title: "Magic of Numbers", date: "" },
    { image: "../src/assets/images/predictions/chief-guest-appearance.jpg", title: "Chief Guest Appearance", date: "" },
    { image: "../src/assets/images/predictions/chief-guest-appearance-1.jpg", title: "Chief Guest Appearance", date: "" },
    { image: "../src/assets/images/predictions/chief-guest-appearance-2.jpg", title: "Chief Guest Appearance", date: "" },
    { image: "../src/assets/images/predictions/chief-guest-appearance-3.jpg", title: "Chief Guest Appearance", date: "" },
    { image: "../src/assets/images/predictions/chief-guest-appearance-4.jpg", title: "Chief Guest Appearance", date: "" },
    { image: "../src/assets/images/predictions/top-10-tycoons-of-jaipur.jpg", title: "Top 10 Tycoons of Jaipur", date: "" },
    // About & Awards
    { image: "../src/assets/images/predictions/about-surbhi-gupta.jpg", title: "About Surbhi Gupta", date: "" },
    { image: "../src/assets/images/predictions/about-surbhi-gupta-1.jpg", title: "About Surbhi Gupta", date: "" },
    { image: "../src/assets/images/predictions/best-celebrity-international-award.jpg", title: "Best Celebrity International Award", date: "" },
    { image: "../src/assets/images/predictions/best-celebrity-international-award-0.jpg", title: "Best Celebrity International Award", date: "" },
    { image: "../src/assets/images/predictions/best-celebrity-international-award-1.jpg", title: "Best Celebrity International Award", date: "" },
    { image: "../src/assets/images/predictions/best-celebrity-international-award-2.jpg", title: "Best Celebrity International Award", date: "" },
  ];

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openLightbox = (index) => {
    setActiveIndex(index);
    setOpen(true);
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section about-hero strip-bottom strip-position white-strip">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5"></div>
            <div className="col-lg-7">
              <div className='hero-section-content'>
                <h1><span>Hi, I'm</span>Surbhi Gupta</h1>
                <h3>Dive into Your Cosmic Future</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="gallery-section">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="section-title">Astrological Predictions</h2>
          <p className="section-subtitle">A glimpse into the cosmic insights and life-changing predictions shared with seekers across the world.</p>
        </div>

        <div className="row">

          {predictions.map((item, index) => (
            <div className="col-lg-4 col-6 mb-4" key={index}>
              <div className="gallery-box" onClick={() => openLightbox(index)}>
                <img src={item.image} alt={item.title} />
                <div className="gallery-box-info">
                  <h4 className="gallery-box-title">{item.title}</h4>
                  {item.date && <span className="gallery-box-date"><i className="fas fa-calendar-alt"></i> {item.date}</span>}
                </div>
              </div>
            </div>
          ))}

        </div>

        {open && (
          <div className="lightbox">

            <button className="close-btn" onClick={() => setOpen(false)}>
              ×
            </button>

            <Swiper
              modules={[Navigation]}
              navigation
              initialSlide={activeIndex}
            >

              {predictions.map((item, index) => (
                <SwiperSlide key={index}>
                  <img src={item.image} alt={item.title} className="lightbox-img"/>
                  <div className="lightbox-info">
                    <h3 className="lightbox-title">{item.title}</h3>
                    {item.date && <span className="lightbox-date"><i className="fas fa-calendar-alt"></i> {item.date}</span>}
                  </div>
                </SwiperSlide>
              ))}

            </Swiper>

          </div>
        )}

      </div>
    </section>

      <section className="explore-more-section strip-top strip-position white-strip">
        <div className="container">
          <div className="text-center mb-5">
            <div className="explore-more-divider"><span>✦</span></div>
            <h3 className="explore-more-title">Explore More</h3>
            <p className="explore-more-subtitle">Continue your cosmic journey</p>
          </div>
          <div className="row justify-content-center g-4">
            <div className="col-md-4">
              <Link to="/celebrities" className="explore-more-card">
                <div className="explore-more-card-icon">
                  <i className="fas fa-star"></i>
                </div>
                <span>Celebrity Encounters</span>
                <span className="explore-more-card-arrow">— — →</span>
              </Link>
            </div>
            <div className="col-md-4">
              <Link to="/awards" className="explore-more-card">
                <div className="explore-more-card-icon">
                  <i className="fas fa-trophy"></i>
                </div>
                <span>Awards & Recognition</span>
                <span className="explore-more-card-arrow">— — →</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default PredictionPage;
