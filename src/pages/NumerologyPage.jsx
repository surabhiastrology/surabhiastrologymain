import Header from '../components/Header';
import Footer from '../components/Footer';

const lifePathNumbers = [
  {
    num: "1", title: "The Leader",
    planet: "Sun", color: "#e8a020",
    traits: ["Independent", "Ambitious", "Pioneering"],
    insight: "You are born to lead. Your soul craves originality and self-expression. Embrace your uniqueness.",
  },
  {
    num: "2", title: "The Diplomat",
    planet: "Moon", color: "#7eb8d4",
    traits: ["Sensitive", "Cooperative", "Intuitive"],
    insight: "You thrive in partnerships. Your gift is bringing harmony and empathy to every relationship.",
  },
  {
    num: "3", title: "The Creator",
    planet: "Jupiter", color: "#e0c040",
    traits: ["Creative", "Expressive", "Joyful"],
    insight: "You carry the energy of joy and creativity. Art, words and music are your natural gifts.",
  },
  {
    num: "4", title: "The Builder",
    planet: "Rahu", color: "#7a9e6e",
    traits: ["Disciplined", "Loyal", "Grounded"],
    insight: "You build lasting foundations. Stability, hard work and integrity define your path.",
  },
  {
    num: "5", title: "The Explorer",
    planet: "Mercury", color: "#6ab0a8",
    traits: ["Adventurous", "Versatile", "Free-spirited"],
    insight: "Change is your playground. You seek freedom, variety and new experiences in all things.",
  },
  {
    num: "6", title: "The Nurturer",
    planet: "Venus", color: "#d47ea0",
    traits: ["Caring", "Responsible", "Harmonious"],
    insight: "Love and service are your calling. You find purpose in protecting and nurturing those around you.",
  },
  {
    num: "7", title: "The Seeker",
    planet: "Ketu", color: "#9b7ec8",
    traits: ["Analytical", "Spiritual", "Introspective"],
    insight: "You walk the path of truth. Deep thinking, solitude and wisdom are your greatest treasures.",
  },
  {
    num: "8", title: "The Achiever",
    planet: "Saturn", color: "#8a8a9a",
    traits: ["Powerful", "Authoritative", "Resilient"],
    insight: "You are destined for material mastery. Power, ambition and karmic lessons shape your journey.",
  },
  {
    num: "9", title: "The Humanitarian",
    planet: "Mars", color: "#c85050",
    traits: ["Compassionate", "Wise", "Selfless"],
    insight: "You carry the wisdom of all numbers. Your purpose is to serve, heal and uplift the world.",
  },
  {
    num: "11", title: "Master Intuitive",
    planet: "Moon / Sun", color: "#c9a84c",
    traits: ["Visionary", "Inspirational", "Psychic"],
    insight: "A master number of spiritual illumination. You are a channel between the earthly and divine realms.",
    master: true,
  },
  {
    num: "22", title: "Master Builder",
    planet: "Uranus", color: "#c9a84c",
    traits: ["Visionary", "Practical", "Transformative"],
    insight: "The most powerful life path. You have the potential to turn grand dreams into lasting reality.",
    master: true,
  },
  {
    num: "33", title: "Master Teacher",
    planet: "Venus / Jupiter", color: "#c9a84c",
    traits: ["Nurturing", "Enlightened", "Sacrificing"],
    insight: "The rarest master number. You are here to uplift humanity through unconditional love and truth.",
    master: true,
  },
];

const NumerologyPage = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-3 strip-bottom strip-position white-strip">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <div className="horoscope-hero-content">
                <p className="horoscope-hero-label">✦ The Language of Numbers ✦</p>
                <h1 className="horoscope-hero-title">Numerology</h1>
                <h3 className="horoscope-hero-sub">Let Your Numbers Reveal the Story of Your Soul</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Life Path Numbers Grid */}
      <section className="horoscope-section">
        <div className="container">

          <div className="text-center mb-5">
            <h2 className="section-title">Life Path Numbers</h2>
            <p className="section-subtitle">Every number holds a vibration. Discover the cosmic meaning behind yours and unlock your true potential.</p>
          </div>

          <div className="row g-4">
            {lifePathNumbers.map((n) => (
              <div className={`col-lg-4 col-md-6 ${n.master ? "col-sm-12" : "col-sm-6"}`} key={n.num}>
                <div className="num-card" style={{ "--num-color": n.color, borderColor: `${n.color}55` }}>
                  {n.master && <span className="num-master-badge">Master Number</span>}
                  <div className="num-circle" style={{ color: n.color, borderColor: `${n.color}88`, background: `${n.color}18` }}>
                    {n.num}
                  </div>
                  <h4 className="num-title">{n.title}</h4>
                  <p className="num-planet"><i className="fas fa-circle-dot"></i> {n.planet}</p>
                  <div className="num-traits">
                    {n.traits.map((t) => (
                      <span key={t} className="num-trait" style={{ borderColor: `${n.color}66`, color: n.color, background: `${n.color}15` }}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="num-insight">"{n.insight}"</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Why Numerology Section */}
      <section className="numerology-why-section horoscope-why-section strip-top strip-position brown-strip">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <div className="horoscope-why-cards">
                {[
                  { icon: "fas fa-hashtag",       title: "Life Path Number",   desc: "Calculated from your birth date — reveals your core purpose and journey." },
                  { icon: "fas fa-font",           title: "Name Number",        desc: "Derived from the letters of your full birth name — reflects your outer personality." },
                  { icon: "fas fa-heart",          title: "Soul Urge Number",   desc: "The vowels in your name unveil your deepest desires and inner motivations." },
                  { icon: "fas fa-calendar-day",   title: "Destiny Number",     desc: "Shows the opportunities and challenges the universe has planned for your lifetime." },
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

            <div className="col-lg-6">
              <div className="horoscope-why-text">
                <p className="horoscope-why-label">✦ Sacred Science ✦</p>
                <h2 className="horoscope-why-title">Why Numerology Changes Lives</h2>
                <p className="horoscope-why-desc">
                  Numerology is the ancient science of numbers — a cosmic language used by sages, philosophers and mystics across civilizations. Each number carries a unique vibrational frequency that influences your personality, relationships, career and destiny.
                </p>
                <ul className="horoscope-why-list">
                  <li><i className="fas fa-star"></i> Reveals your true life purpose and soul mission</li>
                  <li><i className="fas fa-star"></i> Identifies the best timing for major life decisions</li>
                  <li><i className="fas fa-star"></i> Unlocks compatibility in love and business</li>
                  <li><i className="fas fa-star"></i> Helps you choose a lucky name for yourself or your business</li>
                  <li><i className="fas fa-star"></i> Exposes karmic debts and how to resolve them</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default NumerologyPage;
