/**
 * AVR DABBA - SCROLL-DRIVEN 3D REVEAL & PARALLAX ENGINE
 * Animates cards, headings, and UI sections smoothly on scroll up and down
 */

document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll(
    '.card-3d, .step-card, .why-card, .plan-card, .tech-card, .timeline-node, .section-header, .hero-content, .hero-3d-stage, .story-grid, .rating-overview-card, .quick-rate-form-card, .contact-card-item, .contact-form-box'
  );

  animatedElements.forEach((el, index) => {
    el.classList.add('scroll-reveal-item');
    // Stagger delay within same container
    el.style.setProperty('--reveal-delay', `${(index % 4) * 0.12}s`);
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        // Optional: remove to re-trigger when scrolling up again
        // entry.target.classList.remove('is-visible');
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => revealObserver.observe(el));
});
