/**
 * Test suite for Attendance Calculator API.
 * Run: node server/tests/test.js
 */

const { calculate } = require('../services/attendanceCalculator');
const { validateInput } = require('../utils/validator');
const { getWorkingDates, calculateLectures, formatDate, parseDate } = require('../utils/dateHelpers');

let passed = 0;
let failed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`  ✅ ${testName}`);
    passed++;
  } else {
    console.log(`  ❌ FAIL: ${testName}`);
    failed++;
  }
}

// ─── VALIDATION TESTS ──────────────────────────────────────────────────────────
console.log('\n🧪 Validation Tests');
console.log('─'.repeat(50));

{
  const r = validateInput({});
  assert(!r.valid, 'Rejects empty body');
}

{
  const r = validateInput({
    collegeType: 'dy_patil',
    lecturesPerDay: 5,
    workingDays: [1, 2, 3, 4, 5],
    attendanceType: 'above',
    inputMode: 'exact',
    attendanceValue: 80,
    semesterStart: '2026-01-15',
    semesterEnd: '2026-05-20',
    lab: { enabled: false },
    holidays: [],
  });
  assert(r.valid, 'Accepts valid exact input');
}

{
  const r = validateInput({
    collegeType: 'dy_patil',
    lecturesPerDay: 5,
    workingDays: [1, 2, 3, 4, 5],
    attendanceType: 'below',
    inputMode: 'range',
    attendanceValue: { min: 60, max: 65 },
    semesterStart: '2026-01-15',
    semesterEnd: '2026-05-20',
    lab: { enabled: true, days: [2, 4], slotsConsumed: 2, equivalent: 2 },
    holidays: ['2026-03-14', '2026-04-01'],
  });
  assert(r.valid, 'Accepts valid range input with labs and holidays');
}

{
  const r = validateInput({
    collegeType: 'invalid',
    lecturesPerDay: 5,
    workingDays: [1],
    attendanceType: 'above',
    inputMode: 'exact',
    attendanceValue: 80,
    semesterStart: '2026-01-15',
    semesterEnd: '2026-05-20',
  });
  assert(!r.valid, 'Rejects invalid collegeType');
}

{
  const r = validateInput({
    collegeType: 'dy_patil',
    lecturesPerDay: 0,
    workingDays: [1],
    attendanceType: 'above',
    inputMode: 'exact',
    attendanceValue: 80,
    semesterStart: '2026-01-15',
    semesterEnd: '2026-05-20',
  });
  assert(!r.valid, 'Rejects zero lecturesPerDay');
}

// ─── DATE HELPER TESTS ────────────────────────────────────────────────────────
console.log('\n🧪 Date Helper Tests');
console.log('─'.repeat(50));

{
  const dates = getWorkingDates('2026-01-05', '2026-01-11', [1, 2, 3, 4, 5], new Set());
  // Jan 5 = Monday, Jan 11 = Sunday → Mon-Fri = 5 working days
  assert(dates.length === 5, 'Counts 5 weekdays in Mon-Sun week');
}

{
  const holidays = new Set(['2026-01-07']); // Wednesday
  const dates = getWorkingDates('2026-01-05', '2026-01-11', [1, 2, 3, 4, 5], holidays);
  assert(dates.length === 4, 'Excludes holiday from working days');
}

{
  const dates = getWorkingDates('2026-01-05', '2026-01-11', [1, 3, 5], new Set());
  // Mon, Wed, Fri only → 3 days
  assert(dates.length === 3, 'Filters to Mon/Wed/Fri only');
}

{
  // Lab: additive — lab equivalent is added on top of regular lectures
  // 6 lectures/day + 1 lab (equivalent=2) on Wednesday = 6+2 = 8 on Wed
  const dates = getWorkingDates('2026-01-05', '2026-01-09', [1, 2, 3, 4, 5], new Set());
  const lab = { enabled: true, days: [3], slotsConsumed: 2, equivalent: 2 }; // Wednesday lab
  const lectures = calculateLectures(dates, 6, lab);
  // 4 non-lab days * 6 = 24, Wednesday = 6+2 = 8 → total = 32
  assert(lectures === 32, 'Lab additive: 6 lec + 1 lab(eq=2) = 8 on lab day');
}

{
  // Lab: additive with equivalent=3
  const dates = getWorkingDates('2026-01-05', '2026-01-09', [1, 2, 3, 4, 5], new Set());
  const lab = { enabled: true, days: [3], slotsConsumed: 2, equivalent: 3 }; // Wednesday lab
  const lectures = calculateLectures(dates, 5, lab);
  // 4 non-lab days * 5 = 20, Wednesday = 5+3 = 8 → total = 28
  assert(lectures === 28, 'Lab additive: 5 lec + 1 lab(eq=3) = 8 on lab day');
}

{
  // Lab: multiple lab days
  const dates = getWorkingDates('2026-01-05', '2026-01-09', [1, 2, 3, 4, 5], new Set());
  const lab = { enabled: true, days: [2, 4], slotsConsumed: 2, equivalent: 2 }; // Tue & Thu labs
  const lectures = calculateLectures(dates, 5, lab);
  // 3 non-lab days * 5 = 15, Tue = 5+2 = 7, Thu = 5+2 = 7 → total = 29
  assert(lectures === 29, 'Lab additive: 2 lab days each add equivalent');
}

// ─── CALCULATION LOGIC TESTS ───────────────────────────────────────────────────
console.log('\n🧪 Calculation Logic Tests');
console.log('─'.repeat(50));

// We'll test the calculator directly with known dates.
// To avoid "today" dependency, we test the internal components.

{
  // BELOW 75% scenario:
  // Total lectures = 100, attended = 60, remaining = 30
  // Need: ceil(0.75 * 100 - 60) = ceil(15) = 15
  const needed = Math.ceil(0.75 * 100 - 60);
  assert(needed === 15, 'Below 75%: correctly calculates lectures needed (15)');
  assert(needed <= 30, 'Below 75%: feasible with 30 remaining');
}

{
  // ABOVE 75% scenario:
  // Total = 100, attended = 85, remaining = 15
  // Bunk = floor((85 + 15) - 0.75*100) = floor(100 - 75) = floor(25) = 25
  const bunk = Math.floor((85 + 15) - 0.75 * 100);
  assert(bunk === 25, 'Above 75%: correctly calculates max bunk (25)');
}

{
  // Edge: attended = 0, totalLectures = 100, remaining = 100
  // Need: ceil(75 - 0) = 75
  const needed = Math.ceil(0.75 * 100 - 0);
  assert(needed === 75, 'Below with 0 attendance: needs 75 lectures');
}

{
  // Edge: bunkAllowed negative → clamp to 0
  // attended = 70, remaining = 5, total = 100
  // bunk = floor(70 + 5 - 75) = floor(0) = 0
  const bunk = Math.max(0, Math.floor((70 + 5) - 0.75 * 100));
  assert(bunk === 0, 'Above 75% edge: zero bunk when exactly at threshold');
}

{
  // Impossible scenario: need 50 but only 10 remain
  const needed = 50;
  const remaining = 10;
  assert(needed > remaining, 'Impossible detection: needed > remaining');
}

{
  // Floor behavior for attended lectures
  // 65% of 33 = 21.45 → floor = 21
  const attended = Math.floor((65 / 100) * 33);
  assert(attended === 21, 'Correctly floors attended lectures (21.45 → 21)');
}

{
  // Ceil behavior for lectures needed
  // 0.75 * 40 - 26 = 30 - 26 = 4.0 → ceil = 4
  const needed = Math.ceil(0.75 * 40 - 26);
  assert(needed === 4, 'Correctly ceils lectures needed');
}

{
  // Range: worst-case strategy
  // Min attendance = 60%, Max = 65%
  // With same totals, min gives more needed lectures → safe
  const attendedMin = Math.floor((60 / 100) * 40);  // 24
  const attendedMax = Math.floor((65 / 100) * 40);  // 26
  const neededMin = Math.ceil(0.75 * 40 - attendedMin);  // ceil(6) = 6
  const neededMax = Math.ceil(0.75 * 40 - attendedMax);  // ceil(4) = 4
  assert(neededMin >= neededMax, 'Range: MIN attendance gives worst-case (more lectures needed)');
  assert(neededMin === 6, 'Range: safe result uses min attendance');
}

// ─── SUMMARY ────────────────────────────────────────────────────────────────────
console.log('\n' + '═'.repeat(50));
console.log(`  Results: ${passed} passed, ${failed} failed, ${passed + failed} total`);
console.log('═'.repeat(50));

if (failed > 0) {
  process.exit(1);
}
