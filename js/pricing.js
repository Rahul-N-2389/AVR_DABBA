/**
 * AVR DABBA - PRICING & SAVINGS CALCULATOR SCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
  const planSelect = document.getElementById('calc-plan');
  const kidsSelect = document.getElementById('calc-kids');
  const totalDisplay = document.getElementById('calc-final-price');
  const perDayDisplay = document.getElementById('calc-per-day');
  const savingsDisplay = document.getElementById('calc-savings');
  const bookBtn = document.getElementById('calc-book-btn');

  function calculatePrice() {
    const plan = planSelect ? planSelect.value : 'monthly';
    const kids = parseInt(kidsSelect ? kidsSelect.value : 1, 10);

    let baseRatePerKid = 1499; // default monthly per child
    let days = 22;
    let canteenCostPerDay = 120; // Avg junk food cost

    if (plan === 'trial') {
      baseRatePerKid = 399; // 5 days
      days = 5;
    } else if (plan === 'term') {
      baseRatePerKid = 3999; // 3 months (~66 days)
      days = 66;
    }

    let siblingDiscountPct = 0;
    if (kids === 2) siblingDiscountPct = 0.15; // 15% off for 2 kids
    if (kids >= 3) siblingDiscountPct = 0.20; // 20% off for 3+ kids

    const grossTotal = baseRatePerKid * kids;
    const finalTotal = Math.round(grossTotal * (1 - siblingDiscountPct));
    const perDayCost = Math.round(finalTotal / (days * kids));
    const canteenTotal = canteenCostPerDay * days * kids;
    const healthSavings = Math.max(0, canteenTotal - finalTotal);

    if (totalDisplay) totalDisplay.textContent = `₹${finalTotal.toLocaleString('en-IN')}`;
    if (perDayDisplay) perDayDisplay.textContent = `Just ₹${perDayCost}/day per child`;
    if (savingsDisplay) savingsDisplay.textContent = `Saves ~₹${healthSavings.toLocaleString('en-IN')} vs Canteen Junk Food!`;

    if (bookBtn) {
      bookBtn.onclick = () => {
        const msg = `Hi AVR Dabba, I calculated pricing for ${kids} child(ren) on the ${plan.toUpperCase()} plan (Total: ₹${finalTotal}). I want to book lunch box pickup!`;
        if (typeof openWhatsApp === 'function') openWhatsApp(msg);
      };
    }
  }

  if (planSelect) planSelect.addEventListener('change', calculatePrice);
  if (kidsSelect) kidsSelect.addEventListener('change', calculatePrice);

  calculatePrice();
});
