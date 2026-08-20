/**
 * AVR DABBA - ENTERPRISE REVIEWS PAGE SCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
  let activeFilterStar = 0;
  let searchQuery = '';

  // 1. Initial Render
  renderReviewsStats();
  renderReviewsList();

  // 2. Initialize Submission Form
  if (typeof initRatingForm === 'function') {
    initRatingForm('page-review-form', () => {
      renderReviewsStats();
      renderReviewsList();
    });
  }

  // 3. Filter Pill Buttons
  const filterBtns = document.querySelectorAll('.filter-pill-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilterStar = parseInt(btn.dataset.star, 10);
      renderReviewsList();
    });
  });

  // 4. Search Filter Input
  const searchInput = document.getElementById('search-reviews-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderReviewsList();
    });
  }

  function renderReviewsStats() {
    if (!window.ratingsEngine) return;
    const stats = window.ratingsEngine.getStats();

    const avgNum = document.getElementById('reviews-avg-num');
    const avgStars = document.getElementById('reviews-avg-stars');
    const totalText = document.getElementById('reviews-total-text');

    if (avgNum) avgNum.textContent = stats.average;
    if (avgStars) avgStars.innerHTML = window.ratingsEngine.renderStars(Math.round(stats.average));
    if (totalText) totalText.textContent = `Based on ${stats.total} verified parent reviews`;

    for (let s = 1; s <= 5; s++) {
      const bar = document.getElementById(`rev-bar-${s}`);
      const pct = document.getElementById(`rev-pct-${s}`);
      if (bar) bar.style.width = `${stats.pcts[s]}%`;
      if (pct) pct.textContent = `${stats.pcts[s]}% (${stats.counts[s]})`;
    }
  }

  function renderReviewsList() {
    if (!window.ratingsEngine) return;
    const container = document.getElementById('full-reviews-list');
    if (!container) return;

    const list = window.ratingsEngine.getReviews(activeFilterStar, searchQuery);

    if (list.length === 0) {
      container.innerHTML = `
        <div style="background:#FFFFFF; padding:3rem; border-radius:18px; text-align:center; border:1.5px dashed #CBD5E1;">
          <i class="bi bi-chat-square-dots" style="font-size:2.5rem; color:#94A3B8;"></i>
          <h4 style="margin-top:0.8rem; color:var(--color-navy);">No matching reviews found</h4>
          <p style="font-size:0.95rem;">Try adjusting your filter or search query.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(rev => `
      <div class="pro-review-card ${rev.isNew ? 'is-new-review' : ''}">
        <div class="review-card-header">
          <div class="parent-profile-wrap">
            <div class="parent-avatar-circle">
              ${rev.initials || rev.name.charAt(0)}
            </div>
            <div class="parent-meta">
              <h4>
                ${rev.name}
                <span class="verified-parent-badge">
                  <i class="bi bi-patch-check-fill"></i> Verified Parent
                </span>
              </h4>
              <div class="school-tag-badge">
                <i class="bi bi-building"></i> ${rev.school} ${rev.childClass ? `• ${rev.childClass}` : ''}
              </div>
            </div>
          </div>
          <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px;">
            ${window.ratingsEngine.renderStars(rev.rating)}
            <span class="review-date-str">${rev.date}</span>
          </div>
        </div>

        <div class="review-body-text">
          "${rev.text}"
        </div>

        <div class="review-card-footer">
          <div class="review-tags-list">
            ${(rev.tags || []).map(t => `<span class="badge-tag badge-gold" style="font-size:0.75rem; padding:3px 10px;"><i class="bi bi-check2"></i> ${t}</span>`).join('')}
          </div>
          <button class="helpful-btn" onclick="handleLikeClick('${rev.id}', this)">
            <i class="bi bi-hand-thumbs-up"></i> Helpful (${rev.likes || 1})
          </button>
        </div>
      </div>
    `).join('');
  }

  window.handleLikeClick = function(id, btn) {
    if (!window.ratingsEngine) return;
    const newLikes = window.ratingsEngine.toggleLike(id);
    btn.innerHTML = `<i class="bi bi-hand-thumbs-up-fill" style="color:var(--color-gold);"></i> Helpful (${newLikes})`;
    btn.style.borderColor = 'var(--color-gold)';
  };
});
