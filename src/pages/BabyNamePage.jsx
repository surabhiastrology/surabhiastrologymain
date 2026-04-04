import Header from '../components/Header';
import Footer from '../components/Footer';

const rashiNames = [
  {
    rashi: "Mesh (Aries)",       icon: "♈", color: "#c85050",
    letters: ["A", "L", "E", "I", "O"],
    planet: "Mars", element: "Fire",
    nameStyle: "Strong & Bold",
    examples: ["Aarav", "Arjun", "Ekta", "Ishaan", "Laksh"],
    insight: "Names starting with these letters bring leadership, courage and a pioneering spirit to the child.",
  },
  {
    rashi: "Vrishabh (Taurus)",  icon: "♉", color: "#7a9e6e",
    letters: ["B", "V", "U", "W"],
    planet: "Venus", element: "Earth",
    nameStyle: "Gentle & Melodious",
    examples: ["Vanya", "Uday", "Bhumi", "Varun", "Uma"],
    insight: "These letters bestow a love of beauty, stability, patience and an artistic temperament.",
  },
  {
    rashi: "Mithun (Gemini)",    icon: "♊", color: "#6ab0a8",
    letters: ["K", "CH", "GH", "Q", "C"],
    planet: "Mercury", element: "Air",
    nameStyle: "Witty & Expressive",
    examples: ["Kiran", "Chetan", "Kabir", "Kavya", "Chirag"],
    insight: "Names with these sounds create a sharp, communicative and intellectually vibrant personality.",
  },
  {
    rashi: "Karka (Cancer)",     icon: "♋", color: "#7eb8d4",
    letters: ["D", "H"],
    planet: "Moon", element: "Water",
    nameStyle: "Nurturing & Soft",
    examples: ["Diya", "Dhruv", "Heer", "Dev", "Hansa"],
    insight: "These letters bring deep emotional intelligence, empathy and a loving, protective nature.",
  },
  {
    rashi: "Simha (Leo)",        icon: "♌", color: "#e8a020",
    letters: ["M", "T"],
    planet: "Sun", element: "Fire",
    nameStyle: "Majestic & Radiant",
    examples: ["Mihir", "Tanvi", "Moksh", "Tara", "Manav"],
    insight: "Names beginning with M or T carry the Sun's energy — confidence, charisma and natural leadership.",
  },
  {
    rashi: "Kanya (Virgo)",      icon: "♍", color: "#c9a84c",
    letters: ["P", "TH", "N"],
    planet: "Mercury", element: "Earth",
    nameStyle: "Precise & Graceful",
    examples: ["Parth", "Nisha", "Priya", "Nakul", "Tharun"],
    insight: "These sounds bring analytical brilliance, discipline, purity and a detail-oriented mind.",
  },
  {
    rashi: "Tula (Libra)",       icon: "♎", color: "#d47ea0",
    letters: ["R", "T"],
    planet: "Venus", element: "Air",
    nameStyle: "Balanced & Charming",
    examples: ["Riya", "Rohan", "Tanisha", "Ritvik", "Rhea"],
    insight: "Names with R or T bless the child with diplomacy, beauty, grace and a sense of fair play.",
  },
  {
    rashi: "Vrishchik (Scorpio)", icon: "♏", color: "#9b7ec8",
    letters: ["N", "Y"],
    planet: "Mars", element: "Water",
    nameStyle: "Intense & Powerful",
    examples: ["Neel", "Yash", "Nandini", "Yuvraj", "Navya"],
    insight: "These letters carry Scorpio's depth — intensity, resilience, mystery and transformative power.",
  },
  {
    rashi: "Dhanu (Sagittarius)", icon: "♐", color: "#e8a020",
    letters: ["BH", "F", "DH", "PH"],
    planet: "Jupiter", element: "Fire",
    nameStyle: "Adventurous & Wise",
    examples: ["Bhoomi", "Dhanya", "Phalgun", "Farhan", "Bhavya"],
    insight: "Jupiter-ruled names inspire wisdom, adventure, optimism and an expansive world view.",
  },
  {
    rashi: "Makar (Capricorn)",  icon: "♑", color: "#8a8a9a",
    letters: ["KH", "J"],
    planet: "Saturn", element: "Earth",
    nameStyle: "Disciplined & Strong",
    examples: ["Jai", "Jiya", "Jagat", "Khushi", "Jatin"],
    insight: "Saturn-blessed names build character, ambition, endurance and a strong sense of responsibility.",
  },
  {
    rashi: "Kumbh (Aquarius)",   icon: "♒", color: "#508cdc",
    letters: ["G", "S", "SH"],
    planet: "Saturn", element: "Air",
    nameStyle: "Innovative & Free",
    examples: ["Gaurav", "Saanvi", "Shiv", "Gargi", "Shlok"],
    insight: "These sounds foster originality, humanitarian values, innovation and independent thinking.",
  },
  {
    rashi: "Meen (Pisces)",      icon: "♓", color: "#7eb8d4",
    letters: ["D", "CH", "Z", "TH"],
    planet: "Jupiter", element: "Water",
    nameStyle: "Dreamy & Intuitive",
    examples: ["Dhara", "Charu", "Zara", "Divya", "Tharini"],
    insight: "Pisces-ruled names bring deep intuition, creative brilliance, compassion and spiritual sensitivity.",
  },
];

const whyPoints = [
  { icon: "fas fa-star",         title: "Numerological Vibration",  desc: "Each letter carries a number (1–9). The sum of your child's name number must align with their birth date for maximum success and harmony." },
  { icon: "fas fa-moon",         title: "Nakshatra Alignment",      desc: "In Vedic tradition, names are chosen based on the baby's birth nakshatra (lunar mansion) — ensuring a lifelong cosmic connection." },
  { icon: "fas fa-sun",          title: "Rashi (Moon Sign) Match",  desc: "Names starting with rashi-specific letters activate the child's natural strengths and planetary blessings from birth." },
  { icon: "fas fa-volume-high",  title: "Sound Frequency",          desc: "The phonetic vibration of a name is called out thousands of times in a lifetime — shaping identity, confidence and destiny." },
];

const BabyNamePage = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-3 baby-hero strip-bottom strip-position white-strip">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <div className="horoscope-hero-content">
                <p className="horoscope-hero-label">✦ Gift Your Child a Cosmic Identity ✦</p>
                <h1 className="horoscope-hero-title">Baby Name</h1>
                <h3 className="horoscope-hero-sub">A Name Chosen by the Stars — A Destiny Written in the Cosmos</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rashi-wise Name Guide */}
      <section className="horoscope-section">
        <div className="container">

          <div className="text-center mb-5">
            <h2 className="section-title">Name by Rashi (Moon Sign)</h2>
            <p className="section-subtitle">In Vedic astrology, the ideal baby name is chosen based on the child's Rashi — the zodiac sign occupied by the Moon at birth. Each Rashi has sacred syllables that awaken the child's highest potential.</p>
          </div>

          <div className="row g-4">
            {rashiNames.map((r) => (
              <div className="col-lg-3 col-md-6" key={r.rashi}>
                <div className="baby-card" style={{ "--baby-color": r.color, borderColor: `${r.color}44` }}>
                  <div className="baby-card-header">
                    <span className="baby-zodiac-icon">{r.icon}</span>
                    <div>
                      <h4 className="baby-rashi">{r.rashi}</h4>
                      <p className="baby-planet"><i className="fas fa-circle-dot" style={{ color: r.color }}></i> {r.planet} · {r.element}</p>
                    </div>
                  </div>
                  <div className="baby-letters">
                    {r.letters.map((l) => (
                      <span key={l} className="baby-letter" style={{ color: r.color, borderColor: `${r.color}66`, background: `${r.color}15` }}>
                        {l}
                      </span>
                    ))}
                  </div>
                  <span className="baby-style" style={{ color: r.color }}>
                    <i className="fas fa-pen-nib"></i> {r.nameStyle}
                  </span>
                  <div className="baby-examples">
                    {r.examples.map((e) => (
                      <span key={e} className="baby-example">{e}</span>
                    ))}
                  </div>
                  <p className="baby-insight">"{r.insight}"</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Why the Right Name Matters */}
      <section className="baby-why-section horoscope-why-section strip-top strip-position brown-strip">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <div className="horoscope-why-text">
                <p className="horoscope-why-label">✦ The Power of a Name ✦</p>
                <h2 className="horoscope-why-title">Why the Right Name Changes Everything</h2>
                <p className="horoscope-why-desc">
                  A name is far more than a label — it is a vibration, a frequency that the universe responds to. In Vedic tradition, the naming ceremony (Namakarana) is one of the 16 sacred samskaras, performed on the 11th or 12th day after birth. The right name aligns the child with cosmic forces that support their soul's journey.
                </p>
                <ul className="horoscope-why-list">
                  <li><i className="fas fa-star"></i> Activates the child's innate planetary strengths</li>
                  <li><i className="fas fa-star"></i> Creates harmony between name number and destiny number</li>
                  <li><i className="fas fa-star"></i> Aligns the child's identity with their life purpose</li>
                  <li><i className="fas fa-star"></i> Brings lifelong luck, health and success vibrations</li>
                  <li><i className="fas fa-star"></i> Ensures the name resonates with the family's energy field</li>
                </ul>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="horoscope-why-cards">
                {whyPoints.map((item) => (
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

export default BabyNamePage;
