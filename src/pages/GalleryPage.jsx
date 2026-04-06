import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const GalleryPage = () => {
  const categories = [
    {
      title: 'Predictions',
      description: 'Explore remarkable moments from consultation sessions, live prediction events, and media appearances where cosmic insights were shared with thousands of seekers.',
      image: '/assets/images/predictions/usa-president-prediction-2016.jpg',
      link: '/predictions',
      label: 'View Predictions',
    },
    {
      title: 'Awards',
      description: 'A proud collection of recognitions and honours received for outstanding contributions to astrology, numerology, and spiritual guidance over decades of service.',
      image: '/assets/images/awards/aw2.jpg',
      link: '/awards',
      label: 'View Awards',
    },
    {
      title: 'Celebrity',
      description: 'Glimpses of memorable consultations with renowned personalities from Bollywood, politics, sports, and business who have sought cosmic guidance.',
      image: '/assets/images/celebrities/celeb-1.png',
      link: '/celebrities',
      label: 'View Celebrities',
    },
  ];

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section about-hero hero-section-2 strip-bottom strip-position white-strip">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5"></div>
            <div className="col-lg-7">
              <div className='hero-section-content'>
                <h1><span>A Glimpse into Our</span>Spiritual World</h1>
                <h3>My Journey Through Pictures</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Categories */}
      <section className="gallery-categories-section">
        <div className="container">
          <div className="text-center gallery-categories-header">
            <p className="gallery-categories-subtitle">Browse Our Collection</p>
            <h2 className="gallery-categories-title head-title">Explore the Moments</h2>
          </div>
          <div className="row g-4">
            {categories.map((cat) => (
              <div className="col-lg-4 col-md-6" key={cat.title}>
                <div className="gallery-cat-card">
                  <div className="gallery-cat-image">
                    <img src={cat.image} alt={cat.title} />
                    <div className="gallery-cat-overlay"></div>
                  </div>
                  <div className="gallery-cat-body">
                    <h3 className="gallery-cat-title">{cat.title}</h3>
                    <p className="gallery-cat-desc">{cat.description}</p>
                    <Link to={cat.link} className="gallery-cat-btn">
                      {cat.label} <i className="fas fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default GalleryPage;
