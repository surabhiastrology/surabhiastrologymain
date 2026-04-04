import Header from '../components/Header';
import Footer from '../components/Footer';

const zodiacSigns = [
  { sign: "Aries",       dates: "Mar 21 – Apr 19", icon: "♈", element: "Fire",  insight: "Bold energy drives you toward new beginnings. Trust your instincts." },
  { sign: "Taurus",      dates: "Apr 20 – May 20", icon: "♉", element: "Earth", insight: "Stability and patience bring rewards. Focus on long-term goals." },
  { sign: "Gemini",      dates: "May 21 – Jun 20", icon: "♊", element: "Air",   insight: "Communication opens doors. Express your ideas with confidence." },
  { sign: "Cancer",      dates: "Jun 21 – Jul 22", icon: "♋", element: "Water", insight: "Emotions guide your path. Nurture relationships and inner peace." },
  { sign: "Leo",         dates: "Jul 23 – Aug 22", icon: "♌", element: "Fire",  insight: "Your radiance inspires others. Step into the spotlight you deserve." },
  { sign: "Virgo",       dates: "Aug 23 – Sep 22", icon: "♍", element: "Earth", insight: "Precision and dedication lead to mastery. Details make the difference." },
  { sign: "Libra",       dates: "Sep 23 – Oct 22", icon: "♎", element: "Air",   insight: "Balance is your strength. Seek harmony in all your decisions." },
  { sign: "Scorpio",     dates: "Oct 23 – Nov 21", icon: "♏", element: "Water", insight: "Transformation is near. Embrace depth and hidden truths." },
  { sign: "Sagittarius", dates: "Nov 22 – Dec 21", icon: "♐", element: "Fire",  insight: "Adventure calls. Expand your horizons and seek higher wisdom." },
  { sign: "Capricorn",   dates: "Dec 22 – Jan 19", icon: "♑", element: "Earth", insight: "Discipline builds empires. Your persistence will be rewarded." },
  { sign: "Aquarius",    dates: "Jan 20 – Feb 18", icon: "♒", element: "Air",   insight: "Innovation sets you apart. Embrace your unique vision for the future." },
  { sign: "Pisces",      dates: "Feb 19 – Mar 20", icon: "♓", element: "Water", insight: "Intuition is your compass. Let creativity and compassion lead the way." },
];

const elementColors = {
  Fire:  { border: "rgba(255, 100, 40, 0.4)",  glow: "rgba(255, 100, 40, 0.15)",  label: "#ff6428" },
  Earth: { border: "rgba(100, 180, 80, 0.4)",  glow: "rgba(100, 180, 80, 0.15)",  label: "#64b450" },
  Air:   { border: "rgba(100, 180, 255, 0.4)", glow: "rgba(100, 180, 255, 0.15)", label: "#64b4ff" },
  Water: { border: "rgba(80, 140, 220, 0.4)",  glow: "rgba(80, 140, 220, 0.15)",  label: "#508cdc" },
};

const HoroscopePage = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-3 strip-bottom strip-position white-strip">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <div className="horoscope-hero-content">
                <p className="horoscope-hero-label">✦ Celestial Guidance ✦</p>
                <h1 className="horoscope-hero-title">Horoscope</h1>
                <h3 className="horoscope-hero-sub">Discover What the Stars Have Written for You</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zodiac Signs Grid */}
      <section className="horoscope-section">
        <div className="container">

          <div className="text-center mb-5">
            <h2 className="section-title">Your Zodiac Reading</h2>
            <p className="section-subtitle">Select your sign and unveil the cosmic message the universe holds for you.</p>
          </div>

          <div className="row g-4">
            {zodiacSigns.map((z) => {
              const colors = elementColors[z.element];
              return (
                <div className="col-lg-3 col-md-4 col-sm-6" key={z.sign}>
                  <div
                    className="zodiac-card"
                    style={{
                      borderColor: colors.border,
                      "--zodiac-glow": colors.glow,
                      "--zodiac-label": colors.label,
                    }}
                  >
                    <div className="zodiac-icon">{z.icon}</div>
                    <h4 className="zodiac-name">{z.sign}</h4>
                    <p className="zodiac-dates">{z.dates}</p>
                    <span className="zodiac-element" style={{ color: colors.label }}>
                      {z.element}
                    </span>
                    <p className="zodiac-insight">"{z.insight}"</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Why Horoscope Section */}
      <section className="horoscope-why-section strip-top strip-position brown-strip">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="horoscope-why-text">
                <p className="horoscope-why-label">✦ Ancient Wisdom ✦</p>
                <h2 className="horoscope-why-title">Why Trust Vedic Horoscopes?</h2>
                <p className="horoscope-why-desc">
                  Vedic astrology, rooted in thousands of years of cosmic study, decodes the planetary blueprint of your life. Unlike Western astrology, it uses the sidereal zodiac — aligned with the actual positions of stars — giving deeper precision and accuracy.
                </p>
                <ul className="horoscope-why-list">
                  <li><i className="fas fa-star"></i> Pinpoints your life purpose and dharma</li>
                  <li><i className="fas fa-star"></i> Reveals karmic patterns from past lives</li>
                  <li><i className="fas fa-star"></i> Guides relationships, career and finances</li>
                  <li><i className="fas fa-star"></i> Predicts auspicious timings with precision</li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="horoscope-why-cards">
                {[
                  { icon: "fas fa-sun",    title: "Sun Sign",    desc: "Your core identity, ego and life purpose." },
                  { icon: "fas fa-moon",   title: "Moon Sign",   desc: "Your emotions, instincts and inner self." },
                  { icon: "fas fa-star",   title: "Rising Sign", desc: "How the world perceives you at first glance." },
                  { icon: "fas fa-globe",  title: "Nakshatra",   desc: "Your lunar mansion — the soul's true compass." },
                ].map((item) => (
                  <div className="horoscope-mini-card" key={item.title}>
                    <div className="horoscope-mini-icon">
                      <i className={item.icon}></i>
                    </div>
                    <div>
                      <h5>{item.title}</h5>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HoroscopePage;
