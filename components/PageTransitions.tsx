'use client';
import { useEffect } from 'react';

export default function PageTransitions() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = document.querySelectorAll('.about-visual, .about-content, .service-card, .scholarship-visual, .scholarship-content, .destination-heading, .destination-layout, .why-intro, .value-cards article, .process-grid li, .consultation-copy, .enquiry-panel, .faq-intro, .faq-list');
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('section-reveal');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return null;
}
