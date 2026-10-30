import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AwardsPage = () => {

  const images = [
    "/assets/images/awards/aw-1.jpg",
    "/assets/images/awards/aw2.jpg",
    "/assets/images/awards/aw3.jpg",
    "/assets/images/awards/aw9.jpg",
    "/assets/images/awards/aw10.jpg",
    "/assets/images/awards/aw12.jpg",
    "/assets/images/awards/aw13.jpg",
    "/assets/images/awards/aw14.jpg",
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
                <h1><span>Honored by</span>the Universe</h1>
                <h3>Prestigious Awards & Recognition</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="gallery-section">
        <div className="container">

          <div className="text-center mb-5">
            <h2 className="section-title">Awards & Recognition</h2>
            <p className="section-subtitle">A legacy of excellence recognized by esteemed institutions and industry leaders across the nation.</p>
          </div>

          <div className="row">
            {images.map((img, index) => (
              <div className="col-md-4 col-6 mb-4" key={index}>
                <div className="gallery-box" onClick={() => openLightbox(index)}>
                  <img src={img} alt="award" />
                </div>
              </div>
            ))}
          </div>

          {open && (
            <div
              className="lightbox"
              role="dialog"
              aria-modal="true"
              aria-label="Award image viewer"
              onClick={(event) => {
                if (event.target === event.currentTarget) setOpen(false);
              }}
            >
              <button className="close-btn" type="button" aria-label="Close image viewer" onClick={() => setOpen(false)}>×</button>
              <Swiper
                modules={[Navigation]}
                navigation
                initialSlide={activeIndex}
              >
                {images.map((img, index) => (
                  <SwiperSlide key={index}>
                    <img src={img} alt="slide" className="lightbox-img" />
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
              <Link to="/predictions" className="explore-more-card">
                <div className="explore-more-card-icon">
                  <i className="fas fa-moon"></i>
                </div>
                <span>Astrological Predictions</span>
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

export default AwardsPage;
