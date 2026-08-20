/**
 * AVR DABBA - INTERACTIVE MEAL BUILDER & NUTRITION CALCULATOR
 */

const FOOD_DATABASE = {
  carbs: {
    'phulkas': { name: '3 Soft Ghee Phulkas', cal: 240, prot: 6, carb: 42, fib: 5, icon: '🫓' },
    'rice': { name: 'Jeera Sona Masoori Rice', cal: 220, prot: 4, carb: 48, fib: 2, icon: '🍚' },
    'curdrice': { name: 'Tempered Curd Rice & Pomegranate', cal: 210, prot: 5, carb: 36, fib: 3, icon: '🥣' },
    'pulao': { name: 'Mild Vegetable Pulao', cal: 250, prot: 5, carb: 46, fib: 4, icon: '🥘' }
  },
  curries: {
    'dal': { name: 'Traditional Dal Tadka', cal: 160, prot: 9, carb: 20, fib: 6, icon: '🍲' },
    'paneer': { name: 'Palak Paneer (Homestyle)', cal: 210, prot: 12, carb: 8, fib: 4, icon: '🧀' },
    'rajma': { name: 'Mild Punjabi Rajma', cal: 180, prot: 11, carb: 24, fib: 7, icon: '🍛' },
    'sambar': { name: 'Drumstick & Veg Sambar', cal: 130, prot: 6, carb: 18, fib: 5, icon: '🍲' }
  },
  snacks: {
    'fruits': { name: 'Pomegranate & Apple Slices', cal: 85, prot: 1, carb: 21, fib: 4, icon: '🍎' },
    'salad': { name: 'Crunchy Carrot & Cucumber', cal: 45, prot: 1, carb: 9, fib: 3, icon: '🥕' },
    'makhana': { name: 'Ghee Roasted Makhana', cal: 95, prot: 3, carb: 14, fib: 2, icon: '🍿' },
    'chana': { name: 'Boiled Sprouted Moong Chaat', cal: 110, prot: 7, carb: 16, fib: 5, icon: '🥗' }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  let selected = {
    carb: 'phulkas',
    curry: 'dal',
    snack: 'fruits'
  };

  function updateMealPreview() {
    const carbData = FOOD_DATABASE.carbs[selected.carb];
    const curryData = FOOD_DATABASE.curries[selected.curry];
    const snackData = FOOD_DATABASE.snacks[selected.snack];

    // Update Visual Stack
    const baseEl = document.getElementById('preview-base-text');
    const curryEl = document.getElementById('preview-curry-text');
    const saladEl = document.getElementById('preview-salad-text');

    if (baseEl) baseEl.textContent = `${carbData.icon} ${carbData.name}`;
    if (curryEl) curryEl.textContent = `${curryData.icon} ${curryData.name}`;
    if (saladEl) saladEl.textContent = `${snackData.icon} ${snackData.name}`;

    // Calculate Totals
    const totCal = carbData.cal + curryData.cal + snackData.cal;
    const totProt = carbData.prot + curryData.prot + snackData.prot;
    const totCarb = carbData.carb + curryData.carb + snackData.carb;
    const totFib = carbData.fib + curryData.fib + snackData.fib;

    const elCal = document.getElementById('stat-calories');
    const elProt = document.getElementById('stat-protein');
    const elCarb = document.getElementById('stat-carbs');
    const elFib = document.getElementById('stat-fiber');

    if (elCal) elCal.textContent = `${totCal} kcal`;
    if (elProt) elProt.textContent = `${totProt} g`;
    if (elCarb) elCarb.textContent = `${totCarb} g`;
    if (elFib) elFib.textContent = `${totFib} g`;
  }

  // Bind Buttons
  document.querySelectorAll('.food-choice-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.type;
      const key = btn.dataset.key;
      selected[type] = key;

      // Toggle active inside same type
      document.querySelectorAll(`.food-choice-btn[data-type="${type}"]`).forEach(b => {
        b.classList.toggle('active', b === btn);
      });

      updateMealPreview();
    });
  });

  // Share on WhatsApp
  const bookCustomBtn = document.getElementById('btn-book-custom-meal');
  if (bookCustomBtn) {
    bookCustomBtn.addEventListener('click', () => {
      const carbData = FOOD_DATABASE.carbs[selected.carb];
      const curryData = FOOD_DATABASE.curries[selected.curry];
      const snackData = FOOD_DATABASE.snacks[selected.snack];
      const msg = `Hi AVR Dabba, I planned my child's lunch box menu:\n- Tier 1: ${carbData.name}\n- Tier 2: ${curryData.name}\n- Tier 3: ${snackData.name}\nI would like to book the lunch box pickup service!`;
      if (typeof openWhatsApp === 'function') {
        openWhatsApp(msg);
      }
    });
  }

  // Initial
  updateMealPreview();
});
