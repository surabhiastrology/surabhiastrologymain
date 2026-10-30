import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CelebrityPage = () => {

  const images = [
    "/assets/images/celebrities/celeb-1.png",
    "/assets/images/celebrities/celeb-2.png",
    "/assets/images/celebrities/celeb-3.png",
    "/assets/images/celebrities/celeb-4.png",
    "/assets/images/celebrities/celeb-5.jpg",
    "/assets/images/celebrities/celeb-6.jpg",
    "/assets/images/celebrities/celeb-7.jpeg",
    "/assets/images/celebrities/celeb-8.jpeg",
    "/assets/images/celebrities/celeb-9.jpeg",
    "/assets/images/celebrities/celeb-10.jpeg",
    "/assets/images/celebrities/celeb-11.jpeg",
    "/assets/images/celebrities/celeb-12.jpeg",
    "/assets/images/celebrities/celeb-13.jpeg",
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
                <h3>Trusted by the Stars</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="gallery-section">
        <div className="container">

          <div className="text-center mb-5">
            <h2 className="section-title">Celebrity Encounters</h2>
            <p className="section-subtitle">Moments shared with stars who sought cosmic guidance and divine wisdom.</p>
          </div>

          <div className="row">
            {images.map((img, index) => (
              <div className="col-md-4 col-6 mb-4" key={index}>
                <div className="gallery-box" onClick={() => openLightbox(index)}>
                  <img src={img} alt="celebrity" />
                </div>
              </div>
            ))}
          </div>

          {open && (
            <div
              className="lightbox"
              role="dialog"
              aria-modal="true"
              aria-label="Celebrity image viewer"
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
              <Link to="/predictions" className="explore-more-card">
                <div className="explore-more-card-icon">
                  <i className="fas fa-moon"></i>
                </div>
                <span>Astrological Predictions</span>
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

export default CelebrityPage;
