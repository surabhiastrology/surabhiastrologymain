import React from 'react';

const episodes = [
  {
    title: 'Discuss Number 1 with Celebrity Astrologer Surbhi Gupta',
    videoId: 'S5GhfKUciSs?si=6_zqPy--ZK50waJB',
    episode: 'EP 01',
  },
  {
    title: 'Discuss Number 2 with Celebrity Astrologer Surbhi Gupta',
    videoId: 'P_U1jraKOsM?si=v3bgW20g_G-LJ-Pe',
    episode: 'EP 02',
  },
  {
    title: 'Discuss Number 3 with Celebrity Astrologer Surbhi Gupta',
    videoId: 'PmRGqm5TjC4?si=kcalTd8AjsVsGo2s',
    episode: 'EP 03',
  },
  {
    title: 'Discuss Number 4 with Celebrity Astrologer Surbhi Gupta',
    videoId: 'AUdQJnQx3N0?si=wSOLduK7KhiPWRfY',
    episode: 'EP 04',
  },
  {
    title: 'Discuss Number 5 with Celebrity Astrologer Surbhi Gupta',
    videoId: 'SIhXnZKzooA?si=6nwvwF4O4V9IqpLS',
    episode: 'EP 05',
  },
  {
    title: 'Discuss Number 6 with Celebrity Astrologer Surbhi Gupta',
    videoId: 'TXeV3SzKk30?si=e-ptYQ4HW2G3NX_l',
    episode: 'EP 06',
  },
];

const PodcastSection = () => {
  return (
    <section className="podcast-section">
      <div className="container">
        <div className="text-center mb-4 mb-sm-5">
          <span className="podcast-label"><i className="fas fa-podcast"></i> Podcast</span>
          <h2 className="head-title">Listen & Learn</h2>
          <p className="podcast-subtitle">
            Tune in to Surbhi A Gupta's cosmic wisdom — insightful episodes on astrology, palmistry, numerology, and spiritual growth.
          </p>
        </div>

        <div className="podcast-grid">
          {episodes.map((ep, index) => (
            <div key={index} className="podcast-card">
              <div className="podcast-video-wrap">
                <iframe
                  src={`https://www.youtube.com/embed/${ep.videoId}`}
                  title={ep.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="podcast-card-body">
                <span className="podcast-ep-badge">{ep.episode}</span>
                <h4 className="podcast-card-title">{ep.title}</h4>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <a
            href="https://www.youtube.com/@SurbhiAGupta"
            target="_blank"
            rel="noopener noreferrer"
            className="podcast-cta"
          >
            <i className="fab fa-youtube"></i>
            <span>Watch All Episodes</span>
            <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default PodcastSection;
