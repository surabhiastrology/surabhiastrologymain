import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SELECTORS = [
  '.section-title',
  '.section-subtitle',
  '.head-title',
  '.hero-section-content',
  '.video-content',
  '.video-feature',
  '.about-img-outer',
  '.about-us-content',
  '.stat-box',
  '.modi-premium-wrapper',
  '.feature-card',
  '.service-card',
  '.whatsapp-content',
  '.whatsapp-circle',
  '.benefit-item',
  '.testimonial-card',
  '.podcast-card',
  '.podcast-intro',
  '.faq-item',
  '.gallery-box',
  '.gallery-box-info',
  '.prediction-card',
  '.predictions-content',
  '.explore-more-card',
  '.celebrity-item',
  '.zodiac-card',
  '.num-card',
  '.sig-card',
  '.vaastu-card',
  '.pyramid-card',
  '.baby-card',
  '.horoscope-mini-card',
  '.vaastu-element-card',
  '.horoscope-why-text',
  '.horoscope-why-cards',
  '.numerology-why-section .col-lg-6',
  '.signature-why-section .col-lg-6',
  '.baby-why-section .col-lg-6',
  '.pyramid-why-section .col-lg-6',
  '.vaastu-elements-section .col-lg-6',
  '.wisdom-card',
  '.premium-feature-card',
  '.intro-content',
  '.intro-visual',
  '.contact-item',
  '.social-card-2col',
  '.cslt-ov-box',
  '.cslt-why-card',
  '.cslt-area-card',
  '.cslt-plan-card',
  '.cslt-info-card',
  '.cslt-info-sticky',
  '.cslt-conversation-text',
  '.kl-reveal-card',
  '.kl-author-content',
  '.kl-plan',
  '.kl-step',
  '.kl-id-block',
  '.kl-id-field',
  '.kl-intro-highlight',
  '.ck-intro-left',
  '.ck-intro-card',
  '.nr-disc-pill',
  '.wb-why2-card',
  '.wb-why2-stat',
  '.wb-who-card',
  '.wb-detail-item',
  '.wb-cta-card',
  '.gm-matter-item',
  '.gm-diff-card',
  '.gm-stone-card',
].join(', ');

const ScrollReveal = () => {
  const location = useLocation();

  useEffect(() => {
    // Small delay so DOM is painted after route change
    const timer = setTimeout(() => {
      const elements = document.querySelectorAll(SELECTORS);

      elements.forEach((el) => {
        if (!el.classList.contains('sr-init')) {
          el.classList.add('sr-init');
        }
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('sr-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      elements.forEach((el) => observer.observe(el));

      return () => observer.disconnect();
    }, 100);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return null;
};

export default ScrollReveal;
