import Header from '../components/Header';
import Footer from '../components/Footer';

const signatureTraits = [
  {
    trait: "Large Size",
    icon: "↑",
    color: "#e8a020",
    keyword: "Confidence",
    meaning: "You have a strong sense of self-worth and love to be seen. Leadership comes naturally to you.",
    personality: ["Bold", "Expressive", "Outgoing"],
  },
  {
    trait: "Small Size",
    icon: "↓",
    color: "#7eb8d4",
    keyword: "Precision",
    meaning: "You are thoughtful, detail-oriented and prefer depth over display. A quiet genius within.",
    personality: ["Analytical", "Focused", "Modest"],
  },
  {
    trait: "Upward Slant",
    icon: "↗",
    color: "#6ab0a8",
    keyword: "Optimism",
    meaning: "Your spirit rises naturally. You carry hope, ambition and an infectious positive energy.",
    personality: ["Ambitious", "Hopeful", "Driven"],
  },
  {
    trait: "Downward Slant",
    icon: "↘",
    color: "#9b7ec8",
    keyword: "Caution",
    meaning: "You think before you act. Realism and careful judgment protect you from unnecessary risks.",
    personality: ["Realistic", "Careful", "Reserved"],
  },
  {
    trait: "Illegible Signature",
    icon: "∿",
    color: "#c85050",
    keyword: "Authority",
    meaning: "You are a visionary who values speed and results. Privacy and authority define your aura.",
    personality: ["Decisive", "Private", "Powerful"],
  },
  {
    trait: "Clear Signature",
    icon: "≡",
    color: "#7a9e6e",
    keyword: "Transparency",
    meaning: "You are open, honest and trustworthy. What you show the world is truly who you are.",
    personality: ["Honest", "Open", "Reliable"],
  },
  {
    trait: "Underlined Signature",
    icon: "_",
    color: "#d47ea0",
    keyword: "Self-Worth",
    meaning: "You place great importance on your identity. A natural achiever with deep pride in your work.",
    personality: ["Proud", "Achieving", "Determined"],
  },
  {
    trait: "Heavy Pressure",
    icon: "⬛",
    color: "#8a8a9a",
    keyword: "Intensity",
    meaning: "You feel deeply and act with conviction. Your passion leaves a lasting mark on everything you touch.",
    personality: ["Passionate", "Intense", "Committed"],
  },
  {
    trait: "Light Pressure",
    icon: "□",
    color: "#e0c040",
    keyword: "Sensitivity",
    meaning: "You are gentle, adaptable and spiritually attuned. Empathy is your greatest strength.",
    personality: ["Sensitive", "Flexible", "Intuitive"],
  },
];

const signatureElements = [
  { icon: "fas fa-ruler-horizontal", title: "Baseline",      desc: "Reveals your emotional stability and how you handle life's ups and downs." },
  { icon: "fas fa-compress-arrows-alt", title: "Spacing",    desc: "Indicates how you manage personal boundaries and social relationships." },
  { icon: "fas fa-pen-nib",          title: "Pen Pressure",  desc: "Shows the depth of your emotions and the energy you invest in life." },
  { icon: "fas fa-text-height",      title: "Letter Size",   desc: "Reflects your self-image, ego strength and need for recognition." },
];

const SignaturePage = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-3 strip-bottom strip-position white-strip">
        <div className="container">
          <div className="col-12 text-center">
              <div className="horoscope-hero-content">
                <p className="horoscope-hero-label">✦ The Science of Self ✦</p>
                <h1 className="horoscope-hero-title">Signature Analysis</h1>
                <h3 className="horoscope-hero-sub">Your Signature is the Window to Your Soul</h3>
              </div>
            </div>
        </div>
      </section>

      {/* Signature Traits Grid */}
      <section className="horoscope-section">
        <div className="container">

          <div className="text-center mb-5">
            <h2 className="section-title">What Your Signature Reveals</h2>
            <p className="section-subtitle">Every stroke, slant and pressure point in your signature carries a hidden message about your true personality and destiny.</p>
          </div>

          <div className="row g-4">
            {signatureTraits.map((s) => (
              <div className="col-lg-4 col-md-6" key={s.trait}>
                <div className="sig-card" style={{ "--sig-color": s.color, borderColor: `${s.color}55` }}>
                  <div className="sig-icon-wrap" style={{ color: s.color, borderColor: `${s.color}88`, background: `${s.color}18` }}>
                    <span className="sig-symbol">{s.icon}</span>
                  </div>
                  <span className="sig-keyword" style={{ color: s.color, background: `${s.color}18`, borderColor: `${s.color}55` }}>
                    {s.keyword}
                  </span>
                  <h4 className="sig-trait-name">{s.trait}</h4>
                  <p className="sig-meaning">"{s.meaning}"</p>
                  <div className="sig-pills">
                    {s.personality.map((p) => (
                      <span key={p} className="sig-pill" style={{ borderColor: `${s.color}55`, color: s.color, background: `${s.color}12` }}>
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Why Signature Analysis */}
      <section className="signature-why-section horoscope-why-section strip-top strip-position brown-strip">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <div className="horoscope-why-text">
                <p className="horoscope-why-label">✦ Ancient Graphology ✦</p>
                <h2 className="horoscope-why-title">Why Signature Analysis Transforms Lives</h2>
                <p className="horoscope-why-desc">
                  Graphology — the science of handwriting and signature analysis — has been practised for over four centuries. Your signature is the one symbol you create thousands of times in your lifetime, and it holds a mirror to your subconscious mind, hidden strengths and deepest fears.
                </p>
                <ul className="horoscope-why-list">
                  <li><i className="fas fa-star"></i> Reveals your true personality beyond what you project</li>
                  <li><i className="fas fa-star"></i> Identifies hidden blocks to success and wealth</li>
                  <li><i className="fas fa-star"></i> Guides you to design a signature that attracts abundance</li>
                  <li><i className="fas fa-star"></i> Improves confidence, leadership and public image</li>
                  <li><i className="fas fa-star"></i> Unlocks compatibility in professional and personal bonds</li>
                </ul>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="horoscope-why-cards">
                {signatureElements.map((item) => (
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

export default SignaturePage;
