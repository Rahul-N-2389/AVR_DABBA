/**
 * AVR DABBA - HOW IT WORKS & DELIVERY SIMULATOR SCRIPT
 */

const CHECKPOINTS_DATA = [
  {
    step: 1,
    pct: 5,
    title: "1. Parent's Home Kitchen (09:45 AM)",
    status: "Fresh Food Packed Off Stove",
    temp: "78°C (Fresh Hot)",
    desc: "Parent packs the food with love. No early morning panic. Insulated AVR Dabba seal is locked.",
    icon: "🏠"
  },
  {
    step: 2,
    pct: 28,
    title: "2. Doorstep Pickup by Verified Partner (10:30 AM)",
    status: "QR Scanned & Secured in Thermal Carrier",
    temp: "75°C (Steaming)",
    desc: "Our verified delivery partner arrives at the parent's house, scans the student QR code, and places the box in a heavy thermal backpack.",
    icon: "🎒"
  },
  {
    step: 3,
    pct: 55,
    title: "3. Insulated Transit Fleet on Route (11:15 AM)",
    status: "GPS Tracked Route - En Route to School",
    temp: "72°C (Optimal Heat Retention)",
    desc: "Optimized cluster routes minimize transit time. Live location updates keep schools notified.",
    icon: "🚚"
  },
  {
    step: 4,
    pct: 82,
    title: "4. School Gate Security & ID Verification (11:55 AM)",
    status: "Cleared School Security Protocols",
    temp: "70°C (Hot & Fragrant)",
    desc: "Delivered to designated school lunch coordinator with badge verification. Zero unauthorized classroom disruption.",
    icon: "🏫"
  },
  {
    step: 5,
    pct: 100,
    title: "5. Child's Classroom Desk (12:15 PM)",
    status: "Lunch Bell Rings! Hot Homemade Food Served",
    temp: "68°C (Delicious & Perfect)",
    desc: "Child opens the warm dabba and enjoys nutritious homemade lunch. Mother's love delivered with care!",
    icon: "😋"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  let currentStep = 1;
  let simInterval = null;

  const vanMarker = document.getElementById('sim-van');
  const progressBar = document.getElementById('sim-progress');
  const statusTitle = document.getElementById('sim-status-title');
  const statusDesc = document.getElementById('sim-status-desc');
  const statusTemp = document.getElementById('sim-status-temp');
  const statusState = document.getElementById('sim-status-state');
  const playBtn = document.getElementById('btn-sim-play');
  const checkpointButtons = document.querySelectorAll('.sim-checkpoint-btn');

  function updateSimulator(stepNum) {
    currentStep = stepNum;
    const data = CHECKPOINTS_DATA[stepNum - 1];

    if (vanMarker) vanMarker.style.left = `${data.pct}%`;
    if (progressBar) progressBar.style.width = `${data.pct}%`;
    if (statusTitle) statusTitle.textContent = data.title;
    if (statusDesc) statusDesc.textContent = data.desc;
    if (statusTemp) statusTemp.textContent = data.temp;
    if (statusState) statusState.textContent = data.status;

    checkpointButtons.forEach(btn => {
      const bStep = parseInt(btn.dataset.step, 10);
      btn.classList.toggle('active', bStep === stepNum);
    });
  }

  checkpointButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (simInterval) clearInterval(simInterval);
      if (playBtn) playBtn.textContent = '▶️ Auto Play Delivery Journey';
      const step = parseInt(btn.dataset.step, 10);
      updateSimulator(step);
    });
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (simInterval) {
        clearInterval(simInterval);
        simInterval = null;
        playBtn.textContent = '▶️ Auto Play Delivery Journey';
      } else {
        playBtn.textContent = '⏸️ Pause Journey';
        simInterval = setInterval(() => {
          let next = currentStep + 1;
          if (next > CHECKPOINTS_DATA.length) next = 1;
          updateSimulator(next);
        }, 2200);
      }
    });
  }

  // Initial
  updateSimulator(1);
});
