import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const NarendraModiPage = () => {
  return (
    <>
      <Header />

      {/* Hero Section with Narendra Modi Banner */}
      <section className="hero-section modi-hero">
        
      </section>

      {/* Surbhi Gupta's Predictions Section */}
      <section className="modi-predictions-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Surbhi Gupta's Astrological Insights</h2>
            <p className="section-subtitle">Divine predictions that shaped political destiny</p>
          </div>

          <div className="predictions-content">
            <div className="main-prediction">
              <div className="prediction-header">
                <div className="prediction-icon">
                  <i className="fas fa-star"></i>
                </div>
                <h3>The 2014 Prime Ministerial Prediction</h3>
              </div>
              <p className="prediction-text">
                Astrologer Surbhi Gupta has gained recognition for her insightful predictions and unique approach to astrology, which includes analyzing a person's name and signature to understand their destiny and life patterns.
              </p>
              <p className="prediction-text mb-0">
                During the time of India's general elections, Surbhi Gupta made a notable prediction regarding the country's leadership. Based on her astrological analysis, she predicted that Narendra Modi would become the Prime Minister of India in 2014, as his planetary positions were highly favorable at that time.
              </p>
            </div>

            <div className="predictions-grid">
              <div className="prediction-card">
                <div className="card-icon">
                  <i className="fas fa-chart-line"></i>
                </div>
                <h4>Future Leadership Vision</h4>
                <p>
                  She also suggested that Rahul Gandhi could emerge as a potential Prime Ministerial figure around the year 2024, according to her astrological interpretation.
                </p>
              </div>

              <div className="prediction-card">
                <div className="card-icon">
                  <i className="fas fa-heartbeat"></i>
                </div>
                <h4>Health Concerns Alert</h4>
                <p>
                  Surbhi Gupta further mentioned that while Narendra Modi's stars indicated strong political success, there could be possible health concerns around 2015.
                </p>
              </div>

              <div className="prediction-card">
                <div className="card-icon">
                  <i className="fas fa-eye"></i>
                </div>
                <h4>Cosmic Influence</h4>
                <p>
                  Her predictions and astrological insights have drawn attention from many people interested in understanding how cosmic influences may shape important events and leadership outcomes.
                </p>
              </div>
            </div>

            <div className="prediction-note">
              <div className="note-content">
                <i className="fas fa-quote-left"></i>
                <p>
                  Surbhi Gupta's unique approach combines traditional astrological wisdom with modern analysis techniques, providing insights that have proven remarkably accurate in predicting political outcomes and leadership trajectories.
                </p>
                <i className="fas fa-quote-right"></i>
              </div>
            </div>
          </div>

          <div className="text-center mt-5 btn-grp-sec">
            <Link to="/contact" className="btn btn-primary btn-lg me-3">
              <i className="fas fa-calendar-check me-2"></i>
              Get Your Astrological Reading
            </Link>
            <Link to="/about" className="btn btn-outline-light btn-lg">
              <i className="fas fa-user me-2"></i>
              Learn About Surbhi Gupta
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default NarendraModiPage;
