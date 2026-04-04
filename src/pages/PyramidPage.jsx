import Header from '../components/Header';
import Footer from '../components/Footer';

const pyramidBenefits = [
  {
    title: "Health & Healing",
    icon: "fas fa-heart-pulse",
    color: "#c85050",
    symbol: "△",
    description: "Pyramid energy accelerates the body's natural healing process, boosts immunity and relieves chronic pain by channelling cosmic bio-energy into the cells.",
    points: ["Reduces inflammation and pain", "Speeds up wound healing", "Strengthens the immune system", "Balances body chakras"],
  },
  {
    title: "Mental Clarity",
    icon: "fas fa-brain",
    color: "#9b7ec8",
    symbol: "△",
    description: "Meditating under a pyramid creates a powerful energy vortex that silences mental chatter, sharpens focus and deepens spiritual awareness.",
    points: ["Eliminates stress and anxiety", "Enhances concentration", "Deepens meditation states", "Promotes mental peace"],
  },
  {
    title: "Sleep Enhancement",
    icon: "fas fa-moon",
    color: "#7eb8d4",
    symbol: "△",
    description: "Placing a copper pyramid near the bed neutralises negative EMF radiation and creates a serene energy field that promotes deep, restful sleep.",
    points: ["Cures insomnia naturally", "Reduces nightmares and stress dreams", "Recharges the body during sleep", "Aligns the sleep cycle with cosmic rhythms"],
  },
  {
    title: "Wealth & Abundance",
    icon: "fas fa-coins",
    color: "#c9a84c",
    symbol: "△",
    description: "A pyramid placed in the North zone of your home or office activates the wealth corner, removes financial blockages and attracts prosperity.",
    points: ["Clears financial blockages", "Activates the wealth zone", "Increases business opportunities", "Attracts luck and abundance"],
  },
  {
    title: "Relationship Harmony",
    icon: "fas fa-heart",
    color: "#d47ea0",
    symbol: "△",
    description: "Pyramid energy placed in the South-West zone of your home strengthens love, trust and emotional bonding between family members and partners.",
    points: ["Strengthens marital bonds", "Resolves conflicts peacefully", "Enhances empathy and understanding", "Creates a loving home environment"],
  },
  {
    title: "Food & Water Charging",
    icon: "fas fa-droplet",
    color: "#6ab0a8",
    symbol: "△",
    description: "Food and water kept under a pyramid for a few hours become energetically charged — increasing nutritional value and healing properties.",
    points: ["Enhances taste and freshness", "Increases nutritional potency", "Charges water with healing energy", "Preserves food longer"],
  },
  {
    title: "Negative Energy Removal",
    icon: "fas fa-shield-virus",
    color: "#7a9e6e",
    symbol: "△",
    description: "A pyramid absorbs and neutralises negative energies, geopathic stress and harmful vibrations from electronic devices and the environment.",
    points: ["Neutralises geopathic stress", "Shields against EMF radiation", "Clears haunted or heavy spaces", "Creates a protective energy field"],
  },
  {
    title: "Plant Growth",
    icon: "fas fa-seedling",
    color: "#7a9e6e",
    symbol: "△",
    description: "Plants grown inside a pyramid framework grow faster, stay healthier and produce richer yields due to the concentrated cosmic life-force energy.",
    points: ["Accelerates plant growth by up to 30%", "Reduces need for pesticides", "Improves flower and fruit quality", "Creates natural positive vibrations"],
  },
  {
    title: "Career & Success",
    icon: "fas fa-rocket",
    color: "#e8a020",
    symbol: "△",
    description: "Placing a pyramid on your work desk in the North direction supercharges your professional aura, attracts recognition and removes career obstacles.",
    points: ["Removes career blockages", "Boosts confidence and charisma", "Attracts promotions and recognition", "Sharpens decision-making ability"],
  },
];

const pyramidTypes = [
  { icon: "fas fa-gopuram",     title: "Copper Pyramid",    color: "#e8a020", desc: "Most powerful conductor of cosmic energy. Ideal for healing, meditation and home placement." },
  { icon: "fas fa-gem",         title: "Crystal Pyramid",   color: "#7eb8d4", desc: "Amplifies intentions and spiritual energy. Best for manifesting desires and chakra balancing." },
  { icon: "fas fa-tree",        title: "Wooden Pyramid",    color: "#7a9e6e", desc: "Natural and grounding. Perfect for placing in gardens, kitchens and children's rooms." },
  { icon: "fas fa-cube",        title: "Vastu Pyramid",     color: "#9b7ec8", desc: "Specially designed for Vastu correction. Neutralises directional doshas in homes and offices." },
];

const PyramidPage = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-3 pyramid-hero strip-bottom strip-position white-strip">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <div className="horoscope-hero-content">
                <p className="horoscope-hero-label">✦ Sacred Geometry & Cosmic Energy ✦</p>
                <h1 className="horoscope-hero-title">Pyramid Therapy</h1>
                <h3 className="horoscope-hero-sub">Harness the Ancient Power of the Pyramid to Heal & Transform</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="horoscope-section">
        <div className="container">

          <div className="text-center mb-5">
            <h2 className="section-title">Benefits of Pyramid Therapy</h2>
            <p className="section-subtitle">The pyramid is the most perfect geometric form in the universe. Its shape focuses cosmic energy into a single point — creating a powerful vortex that heals, protects and transforms every area of your life.</p>
          </div>

          <div className="row g-4">
            {pyramidBenefits.map((b) => (
              <div className="col-lg-4 col-md-6" key={b.title}>
                <div className="pyramid-card" style={{ "--pyr-color": b.color, borderColor: `${b.color}44` }}>
                  <div className="pyramid-card-top">
                    <div className="pyramid-icon-wrap" style={{ color: b.color, borderColor: `${b.color}88`, background: `${b.color}18` }}>
                      <i className={b.icon}></i>
                    </div>
                    <div className="pyramid-triangle" style={{ color: b.color }}>△</div>
                  </div>
                  <h4 className="pyramid-card-title">{b.title}</h4>
                  <p className="pyramid-card-desc">{b.description}</p>
                  <ul className="pyramid-points">
                    {b.points.map((p) => (
                      <li key={p}>
                        <i className="fas fa-caret-right" style={{ color: b.color }}></i>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Pyramid Types + Why Section */}
      <section className="pyramid-why-section horoscope-why-section strip-top strip-position brown-strip">
        <div className="container">

          <div className="text-center mb-5">
            <p className="horoscope-why-label">✦ Choose Your Pyramid ✦</p>
            <h2 className="horoscope-why-title" style={{ textAlign: "center" }}>Types of Healing Pyramids</h2>
            <p style={{ fontFamily: "Raleway, sans-serif", color: "#6b4226", maxWidth: "600px", margin: "0 auto" }}>
              Each pyramid material carries a unique vibrational frequency. Choosing the right pyramid for your intention amplifies its healing effect many times over.
            </p>
          </div>

          <div className="row g-4 mb-5">
            {pyramidTypes.map((t) => (
              <div className="col-lg-3 col-md-6" key={t.title}>
                <div className="vaastu-element-card" style={{ "--el-color": t.color, borderColor: `${t.color}44` }}>
                  <div className="vaastu-element-icon" style={{ color: t.color, borderColor: `${t.color}88`, background: `${t.color}15` }}>
                    <i className={t.icon}></i>
                  </div>
                  <h4 className="vaastu-element-title" style={{ color: t.color }}>{t.title}</h4>
                  <p className="vaastu-element-desc">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="row align-items-center g-5 mt-2">
            <div className="col-lg-6">
              <div className="horoscope-why-text">
                <p className="horoscope-why-label">✦ How It Works ✦</p>
                <h2 className="horoscope-why-title">The Science Behind Pyramid Energy</h2>
                <p className="horoscope-why-desc">
                  The pyramid shape is a perfect resonator of cosmic energy. Its four sloping sides channel universal life-force (prana) downward through the apex and concentrate it at the King's Chamber — located at one-third height from the base — creating a powerful bio-energetic field.
                </p>
                <ul className="horoscope-why-list">
                  <li><i className="fas fa-star"></i> Aligns with the Earth's magnetic field for maximum energy flow</li>
                  <li><i className="fas fa-star"></i> Concentrates prana (life-force energy) at the apex point</li>
                  <li><i className="fas fa-star"></i> Creates a resonance field that neutralises negative vibrations</li>
                  <li><i className="fas fa-star"></i> Works continuously — 24 hours a day, 7 days a week</li>
                  <li><i className="fas fa-star"></i> Amplifies the power of intentions, crystals and remedies</li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="horoscope-why-cards">
                {[
                  { icon: "fas fa-compass",         title: "Correct Orientation",  desc: "Always align pyramid sides to face North, South, East and West for maximum energy." },
                  { icon: "fas fa-layer-group",      title: "King's Chamber Zone",  desc: "The most powerful zone — at 1/3 height from base — ideal for meditation and healing." },
                  { icon: "fas fa-clock",            title: "Charging Duration",    desc: "Keep objects under the pyramid for 4–8 hours for complete energetic charging." },
                  { icon: "fas fa-arrows",    title: "Placement Intent",     desc: "Set a clear intention before placing your pyramid — it amplifies your thought energy." },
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

export default PyramidPage;
