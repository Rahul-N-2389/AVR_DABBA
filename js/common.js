/**
 * AVR DABBA - COMMON SCRIPT & UTILITIES
 * "You Cook With Love - We Deliver With Care"
 */

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  updateNavRatingBadge();
});

function updateNavRatingBadge() {
  const badgeEl = document.getElementById('nav-rating-score');
  if (!badgeEl) return;

  try {
    const raw = localStorage.getItem('avrdabba_reviews_data');
    if (raw) {
      const data = JSON.parse(raw);
      if (data && data.reviews && data.reviews.length > 0) {
        const avg = (data.reviews.reduce((acc, r) => acc + r.rating, 0) / data.reviews.length).toFixed(1);
        badgeEl.innerHTML = `<i class="bi bi-star-fill"></i> ${avg} (${data.reviews.length})`;
        return;
      }
    }
  } catch (e) {
    console.error('Error updating nav badge', e);
  }
  badgeEl.innerHTML = '<i class="bi bi-star-fill"></i> 4.9 (1.2k+)';
}

window.showToast = function(message, isError = false) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${isError ? 'toast-error' : ''}`;
  toast.innerHTML = `
    <span style="font-size: 1.3rem; color: ${isError ? 'var(--color-primary)' : 'var(--color-green)'};">
      <i class="bi ${isError ? 'bi-exclamation-circle-fill' : 'bi-check-circle-fill'}"></i>
    </span>
    <div>${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(50px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
};

window.openWhatsApp = function(customMessage = "Hi AVR Dabba, I want to book school lunch box pickup for my child!") {
  const phone = "919281271759";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(customMessage)}`;
  window.open(url, '_blank');
};
