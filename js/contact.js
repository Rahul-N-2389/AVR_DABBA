/**
 * AVR DABBA - CONTACT & SCHOOL COVERAGE CHECKER SCRIPT
 */

const COVERAGE_HUBS = [
  { name: 'Gachibowli', pincode: '500032', status: 'Active (Daily Express Pickup)' },
  { name: 'Kondapur', pincode: '500084', status: 'Active (Daily Express Pickup)' },
  { name: 'Madhapur / Hitec City', pincode: '500081', status: 'Active (Daily Express Pickup)' },
  { name: 'Jubilee Hills', pincode: '500033', status: 'Active (Daily Express Pickup)' },
  { name: 'Banjara Hills', pincode: '500034', status: 'Active (Daily Express Pickup)' },
  { name: 'Manikonda / Puppalguda', pincode: '500089', status: 'Active (Daily Express Pickup)' },
  { name: 'Nanakramguda / Financial District', pincode: '500075', status: 'Active (Daily Express Pickup)' },
  { name: 'Kukatpally / KPHB', pincode: '500072', status: 'Active (Daily Express Pickup)' },
  { name: 'Miyapur', pincode: '500049', status: 'Active (Daily Express Pickup)' },
  { name: 'Begumpet / Secunderabad', pincode: '500016', status: 'Active (Daily Express Pickup)' }
];

document.addEventListener('DOMContentLoaded', () => {
  const checkBtn = document.getElementById('btn-check-area');
  const inputEl = document.getElementById('checker-input');
  const resultBox = document.getElementById('checker-result');

  function checkCoverage() {
    const q = inputEl ? inputEl.value.trim().toLowerCase() : '';
    if (!q) {
      if (window.showToast) window.showToast('Please enter your area, school name or 6-digit Pincode', true);
      return;
    }

    const match = COVERAGE_HUBS.find(h => 
      h.name.toLowerCase().includes(q) || 
      h.pincode.includes(q)
    );

    if (match || q.includes('school') || q.includes('dps') || q.includes('oakridge') || q.includes('chirec') || q.includes('hps')) {
      resultBox.className = 'checker-result-box success';
      resultBox.innerHTML = `
        <h4 style="font-size:1.1rem; color:#166534; margin-bottom:4px;">🎉 Great news! We deliver to your area & school!</h4>
        <p style="font-size:0.9rem; color:#15803D; margin-bottom:8px;">
          <strong>Pickup Time Slot:</strong> 10:15 AM – 10:45 AM | <strong>Delivery to School Desk:</strong> by 12:15 PM
        </p>
        <a href="javascript:void(0)" onclick="openWhatsApp('Hi AVR Dabba, I verified that my area (${inputEl.value}) is covered. I want to book lunch box pickup!')" class="btn btn-whatsapp" style="font-size:0.85rem; padding:8px 16px;">
          Book Pickup Now via WhatsApp →
        </a>
      `;
    } else {
      resultBox.className = 'checker-result-box info';
      resultBox.innerHTML = `
        <h4 style="font-size:1.05rem; color:#92400E; margin-bottom:4px;">📍 Coverage Expanding Rapidly!</h4>
        <p style="font-size:0.9rem; color:#B45309; margin-bottom:8px;">
          We are adding new routes every week across Hyderabad. Send us your school details on WhatsApp and we will prioritize your route within 24 hours!
        </p>
        <a href="javascript:void(0)" onclick="openWhatsApp('Hi AVR Dabba, please add my school route: ${inputEl.value}')" class="btn btn-gold" style="font-size:0.85rem; padding:8px 16px;">
          Request Route Addition on WhatsApp →
        </a>
      `;
    }
  }

  if (checkBtn) checkBtn.addEventListener('click', checkCoverage);
  if (inputEl) {
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkCoverage();
    });
  }

  // Inquiry Form
  const form = document.getElementById('contact-booking-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const parentName = form.querySelector('#inq-name')?.value.trim();
      const phone = form.querySelector('#inq-phone')?.value.trim();
      const school = form.querySelector('#inq-school')?.value.trim();
      const area = form.querySelector('#inq-area')?.value.trim();
      const note = form.querySelector('#inq-note')?.value.trim();

      const message = `Hi AVR Dabba, I would like to book school lunch box pickup:\n- Parent Name: ${parentName}\n- Phone: ${phone}\n- School Name: ${school}\n- Residential Area: ${area}\n- Note: ${note || 'None'}`;
      
      if (window.showToast) window.showToast('Redirecting to WhatsApp for instant confirmation...');
      setTimeout(() => {
        if (typeof openWhatsApp === 'function') openWhatsApp(message);
      }, 500);
    });
  }
});
