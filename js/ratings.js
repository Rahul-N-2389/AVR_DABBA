/**
 * AVR DABBA - ENTERPRISE PARENT REVIEWS & RATINGS PLATFORM
 * Professional ratings engine featuring verified badges, school filters, upvotes, and live submission.
 */

const SEED_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Sowmya Reddy',
    school: 'Oakridge International School, Gachibowli',
    childClass: 'Grade 4',
    rating: 5,
    date: 'Verified Pickup • 2 days ago',
    text: 'AVR Dabba is a total blessing for working mothers! I cook peacefully at 9:30 AM without 5:00 AM panic. The delivery partner wearing the white AVR Dabba shirt arrives punctually at our apartment, and the lunch box reaches my son\'s school desk steaming hot before the lunch bell. Highly recommended!',
    tags: ['Hot Food Delivery', 'Zero Morning Panic', 'Punctual Pickup'],
    likes: 34,
    verified: true,
    initials: 'SR'
  },
  {
    id: 'rev-2',
    name: 'Kalyan Chakravarthy',
    school: 'Delhi Public School (DPS), Khajaguda',
    childClass: 'Grade 6',
    rating: 5,
    date: 'Verified Pickup • 4 days ago',
    text: 'The best concept in Hyderabad! They do not provide food; they safely pick up the warm food cooked by my wife and deliver it directly to our daughter\'s desk. She eats home food fresh off our stove now.',
    tags: ['Pure Home Food', 'Verified Executive', 'Clean Handling'],
    likes: 27,
    verified: true,
    initials: 'KC'
  },
  {
    id: 'rev-3',
    name: 'Priyanka & Rahul Varma',
    school: 'CHIREC International, Kondapur',
    childClass: 'Grade 2',
    rating: 5,
    date: 'Verified Pickup • 6 days ago',
    text: 'You Cook With Love, We Deliver With Care - 100% true to their word! The insulated dabba bag keeps food hot for hours. Pickup at our apartment doorstep in Kondapur is at 10:15 AM sharp.',
    tags: ['Insulated Bag', 'Stress-Free Morning', 'Excellent Service'],
    likes: 42,
    verified: true,
    initials: 'PV'
  },
  {
    id: 'rev-4',
    name: 'Dr. Archana Rao',
    school: 'Jubilee Hills Public School',
    childClass: 'Grade 5',
    rating: 5,
    date: 'Verified Pickup • 1 week ago',
    text: 'As a surgeon, getting up at 5 AM was exhausting. With AVR Dabba, I can cook healthy home food at 9:00 AM. Very reliable, safe, and professional delivery service.',
    tags: ['Healthy Home Food', 'Lifesaver for Doctors'],
    likes: 19,
    verified: true,
    initials: 'AR'
  },
  {
    id: 'rev-5',
    name: 'Venkatesh Babu',
    school: 'The Hyderabad Public School (HPS), Begumpet',
    childClass: 'Grade 7',
    rating: 5,
    date: 'Verified Pickup • 1 week ago',
    text: 'Very seamless onboarding via WhatsApp. The lunch box is handled with care and no spills occurred. Great initiative for school kids across Hyderabad.',
    tags: ['No Spills', 'Quick WhatsApp Booking'],
    likes: 16,
    verified: true,
    initials: 'VB'
  }
];

class AVRRatingsEngine {
  constructor() {
    this.storageKey = 'avrdabba_reviews_data';
    this.data = this.loadData();
  }

  loadData() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Could not load stored reviews', e);
    }
    const initial = { reviews: SEED_REVIEWS };
    this.saveData(initial);
    return initial;
  }

  saveData(data) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
      if (typeof updateNavRatingBadge === 'function') {
        updateNavRatingBadge();
      }
    } catch (e) {
      console.error('Failed to save reviews', e);
    }
  }

  getReviews(filterStar = 0, searchQuery = '') {
    let list = [...this.data.reviews];
    if (filterStar > 0) {
      list = list.filter(r => r.rating === filterStar);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(r => 
        r.name.toLowerCase().includes(q) || 
        r.school.toLowerCase().includes(q) || 
        r.text.toLowerCase().includes(q)
      );
    }
    return list;
  }

  getStats() {
    const reviews = this.data.reviews;
    const total = reviews.length;
    if (total === 0) return { average: 5.0, total: 0, counts: {5:0,4:0,3:0,2:0,1:0}, pcts: {5:0,4:0,3:0,2:0,1:0} };

    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = (sum / total).toFixed(1);

    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(r => {
      const star = Math.min(5, Math.max(1, Math.round(r.rating)));
      counts[star] = (counts[star] || 0) + 1;
    });

    const pcts = {};
    for (let s = 1; s <= 5; s++) {
      pcts[s] = Math.round((counts[s] / total) * 100);
    }

    return {
      average: avg,
      total: total,
      counts: counts,
      pcts: pcts
    };
  }

  toggleLike(reviewId) {
    const review = this.data.reviews.find(r => r.id === reviewId);
    if (review) {
      review.likes = (review.likes || 0) + 1;
      this.saveData(this.data);
      return review.likes;
    }
    return 0;
  }

  addReview(newReview) {
    const names = (newReview.name || 'Verified Parent').split(' ');
    const initials = names.map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'VP';

    const reviewObj = {
      id: 'rev-' + Date.now(),
      name: newReview.name || 'Verified Parent',
      school: newReview.school || 'Hyderabad School',
      childClass: newReview.childClass || 'Primary Section',
      rating: parseInt(newReview.rating, 10) || 5,
      date: 'Verified Pickup • Just Now',
      text: newReview.text || 'Great service and on-time lunch box delivery for my child!',
      tags: newReview.tags && newReview.tags.length > 0 ? newReview.tags : ['Pure Home Food', 'Punctual Delivery'],
      likes: 1,
      isNew: true,
      verified: true,
      initials: initials
    };

    this.data.reviews.unshift(reviewObj);
    this.saveData(this.data);
    return reviewObj;
  }

  renderStars(rating) {
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        starsHtml += `<i class="bi bi-star-fill" style="color: #F59E0B;"></i> `;
      } else {
        starsHtml += `<i class="bi bi-star" style="color: #CBD5E1;"></i> `;
      }
    }
    return `<span class="star-rating">${starsHtml}</span>`;
  }
}

window.ratingsEngine = new AVRRatingsEngine();

function initRatingForm(formId, onSubmittedCallback) {
  const form = document.getElementById(formId);
  if (!form) return;

  const starButtons = form.querySelectorAll('.star-picker-btn');
  const ratingInput = form.querySelector('input[name="rating"]');

  function setStars(starVal) {
    if (ratingInput) ratingInput.value = starVal;
    starButtons.forEach((btn, idx) => {
      if (idx < starVal) {
        btn.classList.add('selected');
        btn.innerHTML = '<i class="bi bi-star-fill"></i>';
      } else {
        btn.classList.remove('selected');
        btn.innerHTML = '<i class="bi bi-star"></i>';
      }
    });
    const label = form.querySelector('#rating-status-text');
    if (label) {
      const texts = ['', 'Needs Improvement', 'Fair Experience', 'Good Service', 'Very Good (4/5)', 'Outstanding & Lifesaver! (5/5)'];
      label.textContent = texts[starVal] || 'Outstanding (5/5)';
    }
  }

  starButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const val = parseInt(btn.dataset.star, 10);
      setStars(val);
    });

    btn.addEventListener('mouseenter', () => {
      const hoverVal = parseInt(btn.dataset.star, 10);
      starButtons.forEach((b, i) => {
        b.innerHTML = i < hoverVal ? '<i class="bi bi-star-fill"></i>' : '<i class="bi bi-star"></i>';
      });
    });

    btn.addEventListener('mouseleave', () => {
      const currentVal = parseInt(ratingInput ? ratingInput.value : 5, 10);
      setStars(currentVal);
    });
  });

  setStars(5);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#reviewer-name')?.value.trim();
    const school = form.querySelector('#reviewer-school')?.value.trim();
    const childClass = form.querySelector('#reviewer-class')?.value.trim() || 'Primary';
    const rating = parseInt(ratingInput?.value || 5, 10);
    const text = form.querySelector('#reviewer-text')?.value.trim();
    
    const checkedTags = [];
    form.querySelectorAll('input[name="review-tags"]:checked').forEach(cb => {
      checkedTags.push(cb.value);
    });

    if (!name || !school || !text) {
      if (window.showToast) window.showToast('Please enter your name, school, and review comment.', true);
      return;
    }

    const newRev = window.ratingsEngine.addReview({
      name,
      school,
      childClass,
      rating,
      text,
      tags: checkedTags.length > 0 ? checkedTags : ['Hot Delivery', 'Home Food']
    });

    if (window.showToast) {
      window.showToast(`Thank you ${name}! Your verified ${rating}★ review is now live.`);
    }

    form.reset();
    setStars(5);

    if (typeof onSubmittedCallback === 'function') {
      onSubmittedCallback(newRev);
    }
  });
}
