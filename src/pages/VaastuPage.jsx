import Header from "../components/Header";
import Footer from "../components/Footer";

const vaastuRooms = [
  {
    room: "Main Entrance",
    icon: "fas fa-door-open",
    color: "#e8a020",
    direction: "North or East",
    tips: [
      "Keep the entrance well-lit and clutter-free",
      "Place a Swastik or Om symbol on the door",
      "Avoid shoe racks or dustbins at the main door",
      "Use a wooden door for positive energy flow",
    ],
    insight:
      "The main door is the gateway of energy into your home. A Vastu-compliant entrance invites prosperity and positivity.",
  },
  {
    room: "Living Room",
    icon: "fas fa-couch",
    color: "#7a9e6e",
    direction: "North, East or North-East",
    tips: [
      "Place heavy furniture in the South or West zone",
      "Keep the North-East corner light and open",
      "Use light, warm colours like cream or beige",
      "Place a water feature in the North-East",
    ],
    insight:
      "A balanced living room attracts harmonious relationships and a joyful family atmosphere.",
  },
  {
    room: "Master Bedroom",
    icon: "fas fa-bed",
    color: "#9b7ec8",
    direction: "South-West",
    tips: [
      "Sleep with head pointing South or East",
      "Avoid mirrors directly facing the bed",
      "Keep the South-West corner heavy and stable",
      "Use earthy tones — brown, beige or light green",
    ],
    insight:
      "The South-West bedroom promotes deep rest, stability in relationships and financial security.",
  },
  {
    room: "Kitchen",
    icon: "fas fa-utensils",
    color: "#c85050",
    direction: "South-East",
    tips: [
      "Cook facing East for health and prosperity",
      "Keep the cooking stove in the South-East corner",
      "Never place the sink next to the stove",
      "Store grains and food in the South or West",
    ],
    insight:
      "A Vastu-aligned kitchen nourishes health, abundance and the warmth of family bonds.",
  },
  {
    room: "Pooja Room",
    icon: "fas fa-hands-praying",
    color: "#c9a84c",
    direction: "North-East",
    tips: [
      "Place idols facing West, you face East while praying",
      "Keep the pooja room clean and well-lit at all times",
      "Avoid placing the pooja room in the bedroom",
      "Use white, yellow or light colours for the walls",
    ],
    insight:
      "The North-East is the zone of divine energy. A sacred prayer space here amplifies spiritual blessings.",
  },
  {
    room: "Study Room",
    icon: "fas fa-book-open",
    color: "#6ab0a8",
    direction: "North or East",
    tips: [
      "Study desk should face North or East",
      "Keep the study room clutter-free and well-ventilated",
      "Place a Saraswati idol or image in the study",
      "Avoid studying under a beam — it causes mental stress",
    ],
    insight:
      "A North-facing study room sharpens focus, memory and academic success for students and professionals alike.",
  },
  {
    room: "Bathroom",
    icon: "fas fa-shower",
    color: "#7eb8d4",
    direction: "North-West or West",
    tips: [
      "Never locate bathrooms in the North-East corner",
      "Keep the toilet lid closed when not in use",
      "Ensure good ventilation and natural light",
      "Fix all leaking taps — they drain wealth energy",
    ],
    insight:
      "A properly placed bathroom prevents energy leakage and supports physical health and financial wellbeing.",
  },
  {
    room: "Office / Work Space",
    icon: "fas fa-briefcase",
    color: "#d47ea0",
    direction: "North or North-West",
    tips: [
      "Sit facing North or East for maximum productivity",
      "Keep your back to a solid wall, never a window",
      "Place a Laughing Buddha or money plant in the North",
      "Avoid clutter under the desk — it blocks growth",
    ],
    insight:
      "A Vastu-aligned workspace draws opportunities, career growth and financial success effortlessly.",
  },
];

const fiveElements = [
  {
    icon: "fas fa-earth-americas",
    title: "Earth (Prithvi)",
    color: "#7a9e6e",
    desc: "Centre & South-West — governs stability, patience and relationships.",
  },
  {
    icon: "fas fa-fire",
    title: "Fire (Agni)",
    color: "#c85050",
    desc: "South-East — rules energy, passion, fame and transformation.",
  },
  {
    icon: "fas fa-wind",
    title: "Air (Vayu)",
    color: "#7eb8d4",
    desc: "North-West — governs movement, creativity and social connections.",
  },
  {
    icon: "fas fa-droplet",
    title: "Water (Jal)",
    color: "#508cdc",
    desc: "North-East & North — represents flow, clarity and new beginnings.",
  },
  {
    icon: "fas fa-infinity",
    title: "Space (Akasha)",
    color: "#9b7ec8",
    desc: "Centre — the source of all consciousness and cosmic energy.",
  },
];

const VaastuPage = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section hero-section-3 strip-bottom strip-position white-strip">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <div className="horoscope-hero-content">
                <p className="horoscope-hero-label">
                  ✦ Ancient Architecture of Harmony ✦
                </p>
                <h1 className="horoscope-hero-title">Vaastu Tips</h1>
                <h3 className="horoscope-hero-sub">
                  Align Your Space — Transform Your Life
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Room-wise Vaastu Tips */}
      <section className="horoscope-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Room-by-Room Vaastu Guide</h2>
            <p className="section-subtitle">
              Every corner of your home holds an energy. Align each room with
              Vastu principles and invite wealth, health and happiness through
              your doors.
            </p>
          </div>

          <div className="row g-4">
            {vaastuRooms.map((r) => (
              <div className="col-lg-3 col-md-6" key={r.room}>
                <div
                  className="vaastu-card"
                  style={{
                    "--vaastu-color": r.color,
                    borderColor: `${r.color}44`,
                  }}
                >
                  <div
                    className="vaastu-card-icon"
                    style={{
                      color: r.color,
                      borderColor: `${r.color}88`,
                      background: `${r.color}18`,
                    }}
                  >
                    <i className={r.icon}></i>
                  </div>
                  <h4 className="vaastu-card-title">{r.room}</h4>
                  <span
                    className="vaastu-direction"
                    style={{
                      color: r.color,
                      background: `${r.color}15`,
                      borderColor: `${r.color}44`,
                    }}
                  >
                    <i className="fas fa-compass"></i> {r.direction}
                  </span>
                  <ul className="vaastu-tips-list">
                    {r.tips.map((tip) => (
                      <li key={tip}>
                        <i
                          className="fas fa-circle-dot"
                          style={{ color: r.color }}
                        ></i>
                        {tip}
                      </li>
                    ))}
                  </ul>
                  <p className="vaastu-insight">"{r.insight}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five Elements Section */}
      <section className="vaastu-elements-section horoscope-why-section strip-top strip-position brown-strip">
        <div className="container">
          <div className="text-center mb-5">
            <p className="horoscope-why-label">✦ Pancha Bhuta ✦</p>
            <h2 className="horoscope-why-title" style={{ textAlign: "center" }}>
              The Five Elements of Vaastu
            </h2>
            <p
              style={{
                fontFamily: "Raleway, sans-serif",
                color: "#6b4226",
                maxWidth: "640px",
                margin: "0 auto",
              }}
            >
              Vastu Shastra is built on the balance of five cosmic elements —
              Pancha Bhuta. When these elements are in harmony in your space,
              life flows naturally toward abundance and peace.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {fiveElements.map((el) => (
              <div className="col-lg-4 col-md-6" key={el.title}>
                <div
                  className="vaastu-element-card"
                  style={{
                    "--el-color": el.color,
                    borderColor: `${el.color}44`,
                  }}
                >
                  <div
                    className="vaastu-element-icon"
                    style={{
                      color: el.color,
                      borderColor: `${el.color}88`,
                      background: `${el.color}15`,
                    }}
                  >
                    <i className={el.icon}></i>
                  </div>
                  <h4
                    className="vaastu-element-title"
                    style={{ color: el.color }}
                  >
                    {el.title}
                  </h4>
                  <p className="vaastu-element-desc">{el.desc}</p>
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

export default VaastuPage;
