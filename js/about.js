/**
 * AVR DABBA - ABOUT & STORY PAGE SCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
  // Update live rating if present in about stats
  const ratingStatEl = document.getElementById('about-stat-rating');
  if (ratingStatEl && window.ratingsEngine) {
    const stats = window.ratingsEngine.getStats();
    ratingStatEl.textContent = `${stats.average} ★`;
  }
});
