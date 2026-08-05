
const state = {
  currentScreen: 'landing',
  holidays: [],
  lastResult: null,
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const isCalculationPage = window.location.pathname === '/calculation';
const isResultsPage = window.location.pathname === '/results';

function showScreen(screenId) {
  $$('.screen').forEach((s) => s.classList.remove('active'));
  const target = $(`#screen-${screenId}`);
  if (target) {
    target.classList.add('active');
    state.currentScreen = screenId;
    sessionStorage.setItem('currentScreen', screenId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  if (isCalculationPage) {
    initStep1();
    initStep2();
    initToday();
    initDefaultDates();
  }
  initMarquee();

  if (isCalculationPage) {
    const saved = sessionStorage.getItem('currentScreen');
    if (saved && saved !== 'results' && $(`#screen-${saved}`)) {
      showScreen(saved);
    }
  }

  // ── Results page: load result from sessionStorage and render ──
  if (isResultsPage) {
    const savedResult = sessionStorage.getItem('calculationResult');
    if (savedResult) {
      const result = JSON.parse(savedResult);
      state.lastResult = result;
      renderResults(result);
    } else {
      // No result data — redirect back to calculation page
      window.location.href = '/calculation';
    }
  }
});

function initNavigation() {

  if (isCalculationPage) {
    $('#btn-to-step2').addEventListener('click', () => {
      if (validateStep1()) {
        showScreen('step2');
      }
    });

    $('#btn-back-to-step1').addEventListener('click', () => showScreen('step1'));

    $('#btn-calculate').addEventListener('click', handleCalculate);

    $('#error-modal-close').addEventListener('click', () => {
      $('#error-modal').classList.add('hidden');
    });
    $('#error-modal-backdrop').addEventListener('click', () => {
      $('#error-modal').classList.add('hidden');
    });
  }

  // ── Results page navigation ──
  if (isResultsPage) {
    $('#btn-recalculate').addEventListener('click', () => {
      window.location.href = '/calculation';
    });

    $('#btn-new-calc').addEventListener('click', () => {
      sessionStorage.removeItem('calculationResult');
      window.location.href = '/';
    });

    $('#error-modal-close').addEventListener('click', () => {
      $('#error-modal').classList.add('hidden');
    });
    $('#error-modal-backdrop').addEventListener('click', () => {
      $('#error-modal').classList.add('hidden');
    });
  }

  $('#nav-logo').addEventListener('click', (e) => {
    if (isCalculationPage) {
      // Let the <a href="/"> navigate naturally
      return;
    }
    e.preventDefault();
    showScreen('landing');
  });
}

function initStep1() {

  $$('input[name="inputMode"]').forEach((radio) => {
    radio.addEventListener('change', updateAttendanceInput);
  });
  $$('input[name="attendanceType"]').forEach((radio) => {
    radio.addEventListener('change', updateAttendanceInput);
  });

  $$('.stepper-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = $(`#${btn.dataset.target}`);
      const current = parseInt(input.value) || 1;
      if (btn.dataset.action === 'increment') {
        input.value = Math.min(current + 1, parseInt(input.max) || 12);
      } else {
        input.value = Math.max(current - 1, parseInt(input.min) || 1);
      }

      input.classList.add('pulse-success');
      setTimeout(() => input.classList.remove('pulse-success'), 800);
    });
  });

  updateAttendanceInput();
}

function updateAttendanceInput() {
  const inputMode = $('input[name="inputMode"]:checked').value;
  const attendanceType = $('input[name="attendanceType"]:checked').value;

  if (inputMode === 'exact') {
    $('#exact-input-container').classList.remove('hidden');
    $('#range-input-container').classList.add('hidden');
  } else {
    $('#exact-input-container').classList.add('hidden');
    $('#range-input-container').classList.remove('hidden');
    populateRangeOptions(attendanceType);
  }
}

function populateRangeOptions(type) {
  const select = $('#attendanceRange');
  select.innerHTML = '';

  let options;
  if (type === 'above') {
    options = [
      { value: '75-80', label: '75 – 80%' },
      { value: '80-85', label: '80 – 85%' },
      { value: '85-90', label: '85 – 90%' },
      { value: '90-95', label: '90 – 95%' },
    ];
  } else {
    options = [
      { value: '10-15', label: '10 – 15%' },
      { value: '15-20', label: '15 – 20%' },
      { value: '20-25', label: '20 – 25%' },
      { value: '25-30', label: '25 – 30%' },
      { value: '30-35', label: '30 – 35%' },
      { value: '35-40', label: '35 – 40%' },
      { value: '40-45', label: '40 – 45%' },
      { value: '45-50', label: '45 – 50%' },
      { value: '50-55', label: '50 – 55%' },
      { value: '55-60', label: '55 – 60%' },
      { value: '60-65', label: '60 – 65%' },
      { value: '65-70', label: '65 – 70%' },
      { value: '70-75', label: '70 – 75%' },
    ];
  }

  options.forEach((opt) => {
    const el = document.createElement('option');
    el.value = opt.value;
    el.textContent = opt.label;
    select.appendChild(el);
  });
}

function validateStep1() {
  const inputMode = $('input[name="inputMode"]:checked').value;
  const attendanceType = $('input[name="attendanceType"]:checked').value;

  if (inputMode === 'exact') {
    const val = parseFloat($('#attendanceExact').value);
    if (isNaN(val) || val < 0 || val > 100) {
      showError('Please enter a valid attendance percentage (0–100).');
      return false;
    }
    if (attendanceType === 'above' && val < 75) {
      showError('You selected "Above 75%" but entered ' + val + '%. Please select "Below 75%" or enter a value ≥ 75.');
      return false;
    }
    if (attendanceType === 'below' && val >= 75) {
      showError('You selected "Below 75%" but entered ' + val + '%. Please select "Above 75%" or enter a value less than 75.');
      return false;
    }
  }

  return true;
}

function initStep2() {

  $('#working-days-selector').addEventListener('click', (e) => {
    const btn = e.target.closest('.day-btn');
    if (btn) {
      btn.classList.toggle('active');
    }
  });

  $('#labEnabled').addEventListener('change', (e) => {
    const config = $('#lab-config');
    if (e.target.checked) {
      config.classList.remove('hidden');
    } else {
      config.classList.add('hidden');
    }
  });

  $('#lab-days-selector').addEventListener('click', (e) => {
    const btn = e.target.closest('.day-btn');
    if (btn) {
      btn.classList.toggle('active');
    }
  });

  $('#btn-add-holiday').addEventListener('click', addHoliday);
  $('#holiday-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addHoliday();
  });

  $('#lab-info-btn').addEventListener('click', () => {
    $('#lab-info-tooltip').classList.toggle('hidden');
  });

  $('#btn-load-indian-holidays').addEventListener('click', loadIndianHolidays);
}

const INDIAN_HOLIDAYS_2026 = [
  { date: '2026-01-26', name: 'Republic Day' },
  { date: '2026-03-10', name: 'Maha Shivaratri' },
  { date: '2026-03-17', name: 'Holi' },
  { date: '2026-03-21', name: 'Id-ul-Fitr (Eid)' },
  { date: '2026-03-31', name: 'Mahavir Jayanti' },
  { date: '2026-04-03', name: 'Good Friday' },
  { date: '2026-04-14', name: 'Dr. Ambedkar Jayanti' },
  { date: '2026-05-01', name: 'Buddha Purnima / May Day' },
  { date: '2026-05-27', name: 'Id-ul-Zuha (Bakrid)' },
  { date: '2026-06-26', name: 'Muharram' },
  { date: '2026-08-15', name: 'Independence Day' },
  { date: '2026-08-16', name: 'Janmashtami' },
  { date: '2026-08-26', name: 'Milad-un-Nabi' },
  { date: '2026-10-02', name: 'Gandhi Jayanti' },
  { date: '2026-10-20', name: 'Dussehra' },
  { date: '2026-11-08', name: 'Diwali' },
  { date: '2026-11-09', name: 'Diwali (Day 2)' },
  { date: '2026-11-24', name: 'Guru Nanak Jayanti' },
  { date: '2026-12-25', name: 'Christmas' },
];

function loadIndianHolidays() {
  const semStart = $('#semesterStart').value;
  const semEnd = $('#semesterEnd').value;

  let added = 0;
  let skipped = 0;

  INDIAN_HOLIDAYS_2026.forEach((h) => {

    if (semStart && semEnd && (h.date < semStart || h.date > semEnd)) {
      return;
    }

    if (state.holidays.includes(h.date)) {
      skipped++;
      return;
    }
    state.holidays.push(h.date);
    added++;
  });

  state.holidays.sort();
  renderHolidays();

  if (added > 0) {
    showSuccess(`Added ${added} Indian public holiday${added > 1 ? 's' : ''} within your semester range.${skipped > 0 ? ` ${skipped} already existed.` : ''}`);
  } else if (skipped > 0) {
    showError('All Indian holidays are already added.');
  } else {
    showError('No Indian holidays fall within your semester date range.');
  }
}

function initToday() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  $('#currentDate').value = `${y}-${m}-${d}`;
}

function initDefaultDates() {

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  let startDate, endDate;

  if (month <= 5) {
    startDate = `${year}-01-15`;
    endDate = `${year}-05-30`;
  } else {
    startDate = `${year}-07-15`;
    endDate = `${year}-12-15`;
  }

  $('#semesterStart').value = startDate;
  $('#semesterEnd').value = endDate;
}

function addHoliday() {
  const input = $('#holiday-input');
  const dateStr = input.value;

  if (!dateStr) return;

  if (state.holidays.includes(dateStr)) {
    showError('This date is already added as a holiday.');
    return;
  }

  state.holidays.push(dateStr);
  state.holidays.sort();
  input.value = '';
  renderHolidays();
}

function removeHoliday(dateStr) {
  state.holidays = state.holidays.filter((h) => h !== dateStr);
  renderHolidays();
}

function renderHolidays() {
  const container = $('#holiday-list');
  const count = state.holidays.length;

  $('#holiday-count').textContent = `${count} Marked`;

  if (count === 0) {
    container.innerHTML = '<div class="text-center text-on-surface-variant text-sm py-8 italic">No holidays added yet</div>';
    return;
  }

  container.innerHTML = state.holidays
    .map((dateStr) => {
      const d = new Date(dateStr + 'T00:00:00');
      const formatted = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
      return `
        <div class="holiday-chip">
          <span>${formatted}</span>
          <button onclick="removeHoliday('${dateStr}')" title="Remove">
            <span class="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      `;
    })
    .join('');
}

function collectFormData() {
  const lecturesPerDay = parseInt($('#lecturesPerDay').value) || 5;
  const attendanceType = $('input[name="attendanceType"]:checked').value;
  const inputMode = $('input[name="inputMode"]:checked').value;

  const workingDays = [];
  $$('#working-days-selector .day-btn.active').forEach((btn) => {
    workingDays.push(parseInt(btn.dataset.day));
  });

  let attendanceValue;
  if (inputMode === 'exact') {
    attendanceValue = parseFloat($('#attendanceExact').value) || 0;
  } else {
    const range = $('#attendanceRange').value;
    const [min, max] = range.split('-').map(Number);
    attendanceValue = { min, max };
  }

  const semesterStart = $('#semesterStart').value;
  const semesterEnd = $('#semesterEnd').value;
  const currentDate = $('#currentDate').value;

  const labEnabled = $('#labEnabled').checked;
  const lab = { enabled: labEnabled };
  if (labEnabled) {
    lab.days = [];
    $$('#lab-days-selector .day-btn.active').forEach((btn) => {
      lab.days.push(parseInt(btn.dataset.day));
    });
    lab.slotsConsumed = parseInt($('#labSlotsConsumed').value) || 2;
    lab.equivalent = parseInt($('#labEquivalent').value) || 2;
  }

  return {
    lecturesPerDay,
    workingDays,
    attendanceType,
    inputMode,
    attendanceValue,
    semesterStart,
    semesterEnd,
    currentDate,
    lab,
    holidays: state.holidays,
  };
}

function validateStep2() {
  const data = collectFormData();

  if (data.workingDays.length === 0) {
    showError('Please select at least one working day.');
    return false;
  }

  if (!data.semesterStart || !data.semesterEnd) {
    showError('Please set both semester start and end dates.');
    return false;
  }

  if (data.semesterStart >= data.semesterEnd) {
    showError('Semester start date must be before the end date.');
    return false;
  }

  if (data.lab.enabled && (!data.lab.days || data.lab.days.length === 0)) {
    showError('Please select at least one lab day, or disable lab sessions.');
    return false;
  }

  return true;
}

async function handleCalculate() {
  if (!validateStep2()) return;

  const data = collectFormData();
  const btnText = $('#btn-calc-text');
  const btnIcon = $('#btn-calc-icon');
  const btnSpinner = $('#btn-calc-spinner');

  btnText.textContent = 'Calculating...';
  btnIcon.classList.add('hidden');
  btnSpinner.classList.remove('hidden');
  $('#btn-calculate').disabled = true;

  try {
    const response = await fetch('/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (result.status === 'error') {
      showError(result.message);
      return;
    }

    // Store result in sessionStorage and redirect to results page
    state.lastResult = result;
    sessionStorage.setItem('calculationResult', JSON.stringify(result));
    window.location.href = '/results';
    return; // Don't execute the finally block's button reset — we're navigating away
  } catch (err) {
    console.error('API Error:', err);
    showError('Failed to connect to the server. Please ensure the backend is running.');
  } finally {

    btnText.textContent = 'Calculate Analysis';
    btnIcon.classList.remove('hidden');
    btnSpinner.classList.add('hidden');
    $('#btn-calculate').disabled = false;
  }
}

function renderResults(result) {
  const bd = result.breakdown;
  const isBelow = result.resultType === 'below';

  const currentPct = bd.currentAttendance || 0;
  const bestPct = bd.bestPossibleAttendance || currentPct;

  const circumference = 552.92;
  const offset = circumference - (bestPct / 100) * circumference;
  const circle = $('#progress-circle');

  if (isBelow) {
    if (isBelow && bestPct > 75) {
      circle.classList.remove('text-tertiary', 'text-primary');
      circle.classList.add('text-secondary');
    }
    else {
      circle.classList.remove('text-tertiary', 'text-primary');
      circle.classList.add('text-tertiary');
    }
  } else {
    circle.classList.remove('text-tertiary', 'text-primary');
    circle.classList.add('text-secondary');
  }

  setTimeout(() => {
    circle.style.strokeDashoffset = offset;
  }, 100);

  $('#result-percent').textContent = `${bestPct}%`;
  $('#result-circle-label').textContent = 'Best Case';

  const badge = $('#result-badge');
  const badgeIcon = $('#result-badge-icon');
  const badgeText = $('#result-badge-text');

  if (isBelow) {
    if (isBelow && bestPct > 75) {
      badge.className = 'inline-flex items-center gap-2 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full';
      badgeIcon.textContent = 'warning';
      badgeText.textContent = 'Below Target, But Achievable ';
    }
    else {

      badge.className = 'inline-flex items-center gap-2 px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full';
      badgeIcon.textContent = 'warning';
      badgeText.textContent = 'Below Target';
    }
  } else {
    badge.className = 'inline-flex items-center gap-2 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full';
    badgeIcon.textContent = 'check_circle';
    badgeText.textContent = 'On Track';
  }

  if (isBelow) {
    const needed = result.inputMode === 'range' ? result.lecturesNeeded.safe : result.lecturesNeeded;
    const daysNeeded = result.inputMode === 'range' ? result.daysNeeded.safe : result.daysNeeded;
    if (result.isPossible) {
      const dayText = daysNeeded > 0 ? ` (~${daysNeeded} full day${daysNeeded !== 1 ? 's' : ''})` : '';
      $('#result-headline').innerHTML = `You need to attend <span class="text-secondary">${needed} more lecture(s)${dayText}</span> to reach 75%.`;
    } else {
      const bestPct = bd.bestPossibleAttendance || 0;
      $('#result-headline').innerHTML = `Even after attending all lectures, you can only reach <span class="text-error">${bestPct}%</span> — below the 75% target.`;
      const lowAttendanceMeme = new Audio('sound1.mp3');
      lowAttendanceMeme.play();
    }
  } else {
    const bunk = result.inputMode === 'range' ? result.bunkAllowed.safe : result.bunkAllowed;
    const daysBunk = result.inputMode === 'range' ? result.daysBunkAllowed.safe : result.daysBunkAllowed;
    if (bunk > 0) {
      const dayText = daysBunk > 0 ? ` (~${daysBunk} full day${daysBunk !== 1 ? 's' : ''})` : '';
      $('#result-headline').innerHTML = `You can safely skip <span class="text-secondary">${bunk} lecture(s)${dayText}</span> and stay above 75%.`;
    } else {
      $('#result-headline').innerHTML = `You're right at the edge — <span class="text-tertiary">no lectures can be skipped</span>.`;
    }
  }

  $('#result-description').innerHTML = result.message;

  const progressSection = $('#result-progress-section');
  if (isBelow && result.isPossible) {
    const needed = result.inputMode === 'range' ? result.lecturesNeeded.safe : result.lecturesNeeded;
    const remaining = bd.remainingLectures;
    progressSection.classList.remove('hidden');
    $('#result-progress-label').textContent = 'FEASIBILITY';
    $('#result-progress-value').textContent = `${Math.max(0, 100 - Math.round((needed / remaining) * 100))}% BUFFER`;
    $('#result-progress-bar').style.width = `${Math.max(5, 100 - Math.round((needed / remaining) * 100))}%`;
    $('#result-progress-bar').className = 'h-full rounded-full transition-all duration-1000 bg-gradient-to-r from-secondary to-secondary-container';
  } else if (isBelow && !result.isPossible) {

    const bestPct = bd.bestPossibleAttendance || 0;
    progressSection.classList.remove('hidden');
    $('#result-progress-label').textContent = 'BEST POSSIBLE vs TARGET';
    $('#result-progress-value').textContent = `${bestPct}% / 75%`;
    $('#result-progress-bar').style.width = `${Math.min(100, Math.round((bestPct / 75) * 100))}%`;
    $('#result-progress-bar').className = 'h-full rounded-full transition-all duration-1000 bg-gradient-to-r from-error to-tertiary-container';
  } else if (!isBelow) {
    const bunk = result.inputMode === 'range' ? result.bunkAllowed.safe : result.bunkAllowed;
    const remaining = bd.remainingLectures;
    const usagePct = remaining > 0 ? Math.round((bunk / remaining) * 100) : 0;
    progressSection.classList.remove('hidden');
    $('#result-progress-label').textContent = 'SKIP ALLOWANCE';
    $('#result-progress-value').textContent = `${usagePct}% OF REMAINING`;
    $('#result-progress-bar').style.width = `${Math.min(100, usagePct)}%`;
    $('#result-progress-bar').className = 'h-full rounded-full transition-all duration-1000 bg-gradient-to-r from-secondary to-secondary-container';
  } else {
    progressSection.classList.add('hidden');
  }

  if (isBelow) {
    const needed = result.inputMode === 'range' ? result.lecturesNeeded.safe : result.lecturesNeeded;
    const daysNeeded = result.inputMode === 'range' ? result.daysNeeded.safe : result.daysNeeded;
    if (result.isPossible) {
      $('#result-secondary-label').textContent = 'Remaining Lectures';
      $('#result-secondary-value').textContent = bd.remainingLectures;
      const bestPct = bd.bestPossibleAttendance || 0;
      const dayText = daysNeeded > 0 ? ` (≈${daysNeeded} day${daysNeeded !== 1 ? 's' : ''})` : '';
      $('#result-secondary-desc').textContent = `You need ${needed}${dayText} out of these ${bd.remainingLectures} to hit 75%. Attending all would take you to ${bestPct}%.`;
      $('#result-pro-tip').textContent = 'Front-load your attendance early to build a safety net.';
    } else {
      const bestPct = bd.bestPossibleAttendance || 0;
      $('#result-secondary-label').textContent = 'Best Possible';
      $('#result-secondary-value').textContent = `${bestPct}%`;
      const gap = parseFloat((75 - bestPct).toFixed(2));
      $('#result-secondary-desc').textContent = `You'd still fall short of 75% by ${gap}% even with perfect attendance from here.`;
      $('#result-pro-tip').textContent = 'Talk to your academic advisor about your options.';
    }
  } else {
    const buffer = result.inputMode === 'range' ? result.safeBuffer.safe : result.safeBuffer;
    const bunk = result.inputMode === 'range' ? result.bunkAllowed.safe : result.bunkAllowed;
    const daysBunk = result.inputMode === 'range' ? result.daysBunkAllowed.safe : result.daysBunkAllowed;
    $('#result-secondary-label').textContent = 'Safe Buffer';
    $('#result-secondary-value').textContent = buffer;
    if (bunk > 0) {
      const dayText = daysBunk > 0 ? ` (≈${daysBunk} full day${daysBunk !== 1 ? 's' : ''})` : '';
      $('#result-secondary-desc').textContent = `Max skip: ${bunk} lectures${dayText}. We recommend no more than ${buffer} for a comfortable cushion.`;
      $('#result-pro-tip').textContent = 'Spread your skips evenly rather than bunching them together.';
    } else {
      $('#result-secondary-desc').textContent = 'You cannot afford to miss any lectures right now.';
      $('#result-pro-tip').textContent = 'Attend consistently to build a buffer over time.';
    }
  }

  $('#bd-total').textContent = bd.totalLectures;
  $('#bd-attended').textContent = bd.attendedLectures;
  $('#bd-remaining').textContent = bd.remainingLectures;

  $('#bd-current').textContent = `${currentPct}%`;
}

function showError(message) {
  $('#error-modal-message').textContent = message;
  $('#error-modal-title').textContent = 'Something went wrong';
  $('#error-modal-icon').textContent = 'error';
  $('#error-modal-icon-container').className = 'w-14 h-14 rounded-full bg-error-container flex items-center justify-center mx-auto mb-4 transition-colors';
  $('#error-modal-icon').className = 'material-symbols-outlined text-on-error-container text-3xl transition-colors';
  $('#error-modal').classList.remove('hidden');
}

function showSuccess(message) {
  $('#error-modal-message').textContent = message;
  $('#error-modal-title').textContent = 'Success';
  $('#error-modal-icon').textContent = 'check_circle';
  $('#error-modal-icon-container').className = 'w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center mx-auto mb-4 transition-colors';
  $('#error-modal-icon').className = 'material-symbols-outlined text-on-secondary-container text-3xl transition-colors';
  $('#error-modal').classList.remove('hidden');
}

function resetForm() {

 
  $('#lecturesPerDay').value = 5;
  $$('input[name="attendanceType"]')[0].checked = true;
  $$('input[name="inputMode"]')[0].checked = true;
  $('#attendanceExact').value = '';
  updateAttendanceInput();

  $$('#working-days-selector .day-btn').forEach((btn) => {
    const day = parseInt(btn.dataset.day);
    if (day >= 1 && day <= 5) btn.classList.add('active');
    else btn.classList.remove('active');
  });

  initDefaultDates();

  $('#labEnabled').checked = false;
  $('#lab-config').classList.add('hidden');
  $$('#lab-days-selector .day-btn').forEach((btn) => btn.classList.remove('active'));

  state.holidays = [];
  renderHolidays();

  state.lastResult = null;
  sessionStorage.removeItem('calculationResult');
}

window.removeHoliday = removeHoliday;

function initMarquee() {
  const copies = document.querySelectorAll('.floating-text');
  if (copies.length < 2) return;
  const track = copies[0].parentElement;

  const speed = 80;
  let pos = 0;
  let lastTime = performance.now();

  function animate(now) {
    const dt = (now - lastTime) / 1000;
    lastTime = now;
    const trackW = track.offsetWidth;

    pos = (pos + speed * dt) % trackW;

    copies[0].style.transform = `translateX(${pos}px) translateY(-50%)`;
    copies[1].style.transform = `translateX(${pos - trackW}px) translateY(-50%)`;

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}
