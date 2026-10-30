import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';
import PredictionPage from './pages/PredictionPage';
import AwardsPage from './pages/AwardsPage';
import CelebrityPage from './pages/CelebrityPage';
import NarendraModiPage from './pages/NarendraModiPage';
import HoroscopePage from './pages/HoroscopePage';
import NumerologyPage from './pages/NumerologyPage';
import SignaturePage from './pages/SignaturePage';
import VaastuPage from './pages/VaastuPage';
import PyramidPage from './pages/PyramidPage';
import BabyNamePage from './pages/BabyNamePage';
import ConsultationPage from './pages/ConsultationPage';
import KundliPage from './pages/KundliPage';
import CoupleKundliPage from './pages/CoupleKundliPage';
import NumerologyReportPage from './pages/NumerologyReportPage';
import WebinarPage from './pages/WebinarPage';
import GemstonePage from './pages/GemstonePage';
import BabyReportPage from './pages/BabyReportPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import RefundPolicyPage from './pages/RefundPolicyPage';
import NotFoundPage from './pages/NotFoundPage';
import ScrollToTop from './components/ScrollToTop';
import ScrollReveal from './components/ScrollReveal';
import RouteSeo from './components/RouteSeo';
import './assets/css/style.css';
import './assets/css/responsive.css';
import './assets/js/bootstrap.bundle.min.js';

function App() {
  return (
    <Router>
      <RouteSeo />
      <ScrollToTop />
      <ScrollReveal />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/predictions" element={<PredictionPage />} />
        <Route path="/awards" element={<AwardsPage />} />
        <Route path="/celebrities" element={<CelebrityPage />} />
        <Route path="/narendra-modi" element={<NarendraModiPage />} />
        <Route path="/horoscopes" element={<HoroscopePage />} />
        <Route path="/numerology" element={<NumerologyPage />} />
        <Route path="/signature" element={<SignaturePage />} />
        <Route path="/vaastu" element={<VaastuPage />} />
        <Route path="/pyramid-therapy" element={<PyramidPage />} />
        <Route path="/baby-name" element={<BabyNamePage />} />
        <Route path="/consultation" element={<ConsultationPage />} />
        <Route path="/kundli" element={<KundliPage />} />
        <Route path="/couple-kundli" element={<CoupleKundliPage />} />
        <Route path="/numerology-report" element={<NumerologyReportPage />} />
        <Route path="/webinar" element={<WebinarPage />} />
        <Route path="/gemstones" element={<GemstonePage />} />
        <Route path="/baby-report" element={<BabyReportPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-conditions" element={<TermsPage />} />
        <Route path="/refund-policy" element={<RefundPolicyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      
      {/* Fixed WhatsApp Floating Button */}
      <a 
        href="https://wa.me/919251151330"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </Router>
  );
}

export default App
