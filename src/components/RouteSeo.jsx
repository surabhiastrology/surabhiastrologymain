import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://www.surabhiastrology.com';

const pageMetadata = {
  '/': {
    title: 'Astrologer in Jaipur | Surbhi A Gupta – Palmistry & Numerology',
    description: 'Consult astrologer Surbhi A Gupta in Jaipur for Vedic astrology, palmistry, numerology, signature analysis and Vaastu guidance. Appointments in English and Hindi.',
  },
  '/about': {
    title: 'About Surbhi A Gupta | Astrologer in Jaipur',
    description: 'Learn about Jaipur astrologer Surbhi A Gupta, her experience, and her work in Vedic astrology, palmistry, numerology, signature analysis and Vaastu.',
  },
  '/services': {
    title: 'Astrology Services in Jaipur & Online | Surbhi Astrology',
    description: 'Explore astrology services from Surbhi A Gupta, including consultations, Kundli and numerology reports, matchmaking, Vaastu guidance and gemstones.',
  },
  '/contact': {
    title: 'Contact Surbhi A Gupta | Astrology Consultation in Jaipur',
    description: 'Contact Surbhi A Gupta in C-Scheme, Jaipur, to ask about astrology consultations. Appointments are available by phone and WhatsApp.',
  },
  '/gallery': {
    title: 'Gallery, Events & Media Coverage | Surbhi Astrology',
    description: 'View event photographs, awards and media coverage featuring Jaipur astrologer Surbhi A Gupta.',
  },
  '/predictions': {
    title: 'Astrology Predictions & Media Coverage | Surbhi A Gupta',
    description: 'Explore astrology predictions, newspaper features and event coverage featuring Surbhi A Gupta, including JAGS 2026.',
  },
  '/awards': {
    title: 'Awards & Recognition | Surbhi A Gupta, Jaipur Astrologer',
    description: 'View awards and recognitions presented to Surbhi A Gupta for her work in astrology and spiritual guidance.',
  },
  '/celebrities': {
    title: 'Media & Celebrity Appearances | Surbhi A Gupta',
    description: 'See photographs and media appearances featuring astrologer Surbhi A Gupta and public personalities.',
  },
  '/narendra-modi': {
    title: 'Narendra Modi Astrology Prediction | Surbhi A Gupta',
    description: 'Read Surbhi A Gupta’s astrological commentary about Narendra Modi’s political career and the prediction described on this page.',
  },
  '/horoscopes': {
    title: 'Horoscope & Zodiac Readings | Surbhi Astrology',
    description: 'Explore zodiac and horoscope guidance from Surbhi Astrology, with readings based on Vedic astrology.',
  },
  '/numerology': {
    title: 'Numerology Consultation & Guidance | Surbhi Astrology',
    description: 'Learn about numerology readings from Surbhi A Gupta, including name and birth-date analysis.',
  },
  '/signature': {
    title: 'Signature Analysis Consultation | Surbhi A Gupta',
    description: 'Explore signature analysis with Surbhi A Gupta and learn how handwriting features are interpreted in this service.',
  },
  '/vaastu': {
    title: 'Vaastu Guidance for Home & Office | Surbhi Astrology',
    description: 'Explore Vaastu guidance for home and office spaces from Surbhi Astrology in Jaipur.',
  },
  '/pyramid-therapy': {
    title: 'Pyramid Therapy Information | Surbhi Astrology',
    description: 'Learn about the pyramid therapy service offered by Surbhi Astrology and how to ask about an appointment.',
  },
  '/baby-name': {
    title: 'Baby Names by Astrology & Numerology | Surbhi Astrology',
    description: 'Explore baby-name suggestions informed by astrology and numerology from Surbhi Astrology.',
  },
  '/consultation': {
    title: 'Astrology Consultation in Jaipur & Online | Surbhi A Gupta',
    description: 'Ask about a personal astrology consultation with Surbhi A Gupta. Appointments are available in Jaipur and through online contact.',
  },
  '/kundli': {
    title: 'Kundli Analysis & Prediction Report | Surbhi Astrology',
    description: 'Learn about the Surbhi Kundli birth-chart report, its included topics and how to request a report.',
  },
  '/couple-kundli': {
    title: 'Couple Kundli Matching Report | Surbhi Astrology',
    description: 'Explore the Couple Kundli matching report from Surbhi Astrology and the birth details used for the analysis.',
  },
  '/numerology-report': {
    title: 'Name Analysis & Numerology Report | Surbhi Astrology',
    description: 'Learn about the personalized name analysis and numerology report prepared by Surbhi Astrology.',
  },
  '/webinar': {
    title: 'Kundli Astrology Webinar | Surbhi A Gupta',
    description: 'Explore the Kundli Pathshala webinar with astrologer Surbhi A Gupta and learn about birth-chart interpretation.',
  },
  '/gemstones': {
    title: 'Gemstone Guidance & Recommendations | Surbhi Astrology',
    description: 'Explore gemstone guidance from Surbhi Astrology and learn how to enquire about available stones.',
  },
  '/baby-report': {
    title: 'Baby Astrology & Numerology Report | Surbhi Astrology',
    description: 'Learn about the baby report combining birth-chart and numerology details from Surbhi Astrology.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Surbhi Astrology',
    description: 'Read the privacy policy for the Surbhi Astrology website and its services.',
  },
  '/terms-conditions': {
    title: 'Terms & Conditions | Surbhi Astrology',
    description: 'Read the terms and conditions for using the Surbhi Astrology website and services.',
  },
  '/refund-policy': {
    title: 'Refund Policy | Surbhi Astrology',
    description: 'Read the refund and cancellation policy for Surbhi Astrology services and reports.',
  },
};

const setMetaContent = (attribute, key, content) => {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
};

const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const page = pageMetadata[path];
    const isNotFound = !page;
    const metadata = page || {
      title: 'Page Not Found | Surbhi Astrology',
      description: 'The page you requested could not be found.',
    };

    document.title = metadata.title;
    setMetaContent('name', 'description', metadata.description);
    setMetaContent('name', 'robots', isNotFound ? 'noindex,follow' : 'index,follow');
    setMetaContent('property', 'og:title', metadata.title);
    setMetaContent('property', 'og:description', metadata.description);
    setMetaContent('property', 'og:type', 'website');
    setMetaContent('property', 'og:url', `${SITE_URL}${path === '/' ? '/' : path}`);
    setMetaContent('name', 'twitter:card', 'summary');
    setMetaContent('name', 'twitter:title', metadata.title);
    setMetaContent('name', 'twitter:description', metadata.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');

    if (isNotFound) {
      canonical?.remove();
      return;
    }

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }

    canonical.setAttribute('href', `${SITE_URL}${path === '/' ? '/' : path}`);
  }, [pathname]);

  return null;
};

export default RouteSeo;
