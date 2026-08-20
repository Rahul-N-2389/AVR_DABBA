/**
 * AVR DABBA - SMOOTH HOVER EXPANSION ENGINE
 * Clean, subtle scale expansion on mouse hover (no 3D warping or tilt)
 */

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card-3d, .why-card, .step-card, .plan-card, .tech-card, .contact-card-item');

  cards.forEach(card => {
    card.style.transition = 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease';

    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-4px) scale(1.02)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
    });
  });
});
