/**
 * AVR DABBA - HOME PAGE INTERACTION SCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize 3D Dabba Model
  if (typeof init3DDabba === 'function') {
    window.home3dDabba = init3DDabba('dabba-3d-canvas-container');
  }

  // 2. Refresh & Display Live Ratings Summary on Home
  renderHomeRatingsSummary();

  // 3. Initialize Home Quick Rating Form
  if (typeof initRatingForm === 'function') {
    initRatingForm('home-quick-rating-form', (newReview) => {
      renderHomeRatingsSummary();
      renderHomeFeaturedReviews();
    });
  }

  // 4. Render Featured Parent Testimonial Cards
  renderHomeFeaturedReviews();
});

function renderHomeRatingsSummary() {
  if (!window.ratingsEngine) return;
  const stats = window.ratingsEngine.getStats();

  const scoreEl = document.getElementById('home-avg-score');
  const countEl = document.getElementById('home-total-count');
  const starsEl = document.getElementById('home-avg-stars');

  if (scoreEl) scoreEl.textContent = stats.average;
  if (countEl) countEl.textContent = `Based on ${stats.total} verified parent reviews across Hyderabad schools`;
  if (starsEl) starsEl.innerHTML = window.ratingsEngine.renderStars(Math.round(stats.average));

  // Render Bar Charts
  for (let s = 1; s <= 5; s++) {
    const barFill = document.getElementById(`home-bar-${s}`);
    const barPct = document.getElementById(`home-bar-pct-${s}`);
    if (barFill) barFill.style.width = `${stats.pcts[s]}%`;
    if (barPct) barPct.textContent = `${stats.pcts[s]}% (${stats.counts[s]})`;
  }
}

function renderHomeFeaturedReviews() {
  const container = document.getElementById('home-reviews-container');
  if (!container || !window.ratingsEngine) return;

  const reviews = window.ratingsEngine.getReviews().slice(0, 3);

  container.innerHTML = reviews.map(rev => `
    <div class="card-3d why-card ${rev.isNew ? 'gold' : ''}" style="padding: 2rem;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom: 0.8rem;">
        <div>
          <h4 style="font-size:1.18rem; color:var(--color-navy); margin-bottom:3px; display:flex; align-items:center; gap:6px;">
            ${rev.name}
            <i class="bi bi-patch-check-fill" style="color:var(--color-gold); font-size:1rem;" title="Verified Parent"></i>
          </h4>
          <span style="font-size:0.88rem; color:var(--color-gold-dark); font-weight:700;">
            <i class="bi bi-building"></i> ${rev.school}
          </span>
        </div>
        <div>${window.ratingsEngine.renderStars(rev.rating)}</div>
      </div>
      <p style="font-size:1rem; color:var(--color-text); line-height:1.65; margin-bottom:1.2rem; font-style:italic;">
        "${rev.text}"
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:auto;">
        ${rev.tags.map(t => `<span class="badge-tag badge-gold" style="font-size:0.75rem; padding:3px 10px;"><i class="bi bi-check2"></i> ${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
}
