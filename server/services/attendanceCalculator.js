const {
  parseDate,
  formatDate,
  getWorkingDates,
  calculateLectures,
} = require('../utils/dateHelpers');

// The minimum attendance percentage required by the college
const TARGET_PERCENT = 0.75;


// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Convert attendance % to actual lecture count
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Converts a percentage + total lectures into how many lectures were attended.
 * Example: 65% of 100 lectures → floor(0.65 * 100) = 65 attended
 * Uses floor() because partial lectures don't count.
 */
function getAttendedCount(attendancePercent, lecturesTillToday) {
  return Math.floor((attendancePercent / 100) * lecturesTillToday);
}

/**
 * Calculates current attendance as a clean percentage.
 * Returns 0 if no lectures have happened yet (avoids division by zero).
 */
function getCurrentAttendance(attended, lecturesTillToday) {
  if (lecturesTillToday <= 0) return 0;
  return parseFloat(((attended / lecturesTillToday) * 100).toFixed(2));
}

/**
 * Calculates best possible attendance if student attends ALL remaining lectures.
 * Returns 0 if totalLectures is 0 (avoids division by zero).
 */
function getBestPossibleAttendance(attended, remainingLectures, totalLectures) {
  if (totalLectures <= 0) return 0;
  return parseFloat((((attended + remainingLectures) / totalLectures) * 100).toFixed(2));
}


// ─────────────────────────────────────────────────────────────────────────────
// BELOW 75%: Student needs to attend more lectures to reach the target
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Calculates how many lectures a student (below 75%) needs to attend.
 *
 * Key outputs:
 *  - lecturesNeeded: minimum lectures to attend to reach 75%
 *  - daysNeeded: how many full days that translates to (rounded UP)
 *  - isPossible: whether reaching 75% is even achievable with remaining lectures
 */
function calculateBelow(attended, totalLectures, remainingLectures, remainingWorkingDays, lecturesPerDay, currentAttendance, lecturesTillToday) {

  // How many more lectures are needed to hit exactly 75%
  // Formula: (0.75 * totalLectures) - alreadyAttended
  const required = TARGET_PERCENT * totalLectures - attended;
  const lecturesNeeded = Math.max(0, Math.ceil(required));

  // Can the student actually reach 75% with the lectures left?
  const isPossible = lecturesNeeded <= remainingLectures;

  // How many lectures per day they'd need to attend (spread evenly)
  const lecturesPerDayRequired = remainingWorkingDays > 0
    ? Math.ceil(lecturesNeeded / remainingWorkingDays)
    : (lecturesNeeded > 0 ? Infinity : 0);

  // What attendance % will they reach if they attend exactly the needed lectures
  const projectedAttendance = totalLectures > 0
    ? parseFloat((((attended + lecturesNeeded) / totalLectures) * 100).toFixed(2))
    : 0;

  // What attendance % will they reach if they attend ALL remaining lectures
  const bestPossibleAttendance = getBestPossibleAttendance(attended, remainingLectures, totalLectures);

  // Convert lecture count to full days (rounded UP — even a partial day counts as a day to attend)
  const daysNeeded = lecturesPerDay > 0 ? Math.ceil(lecturesNeeded / lecturesPerDay) : 0;

  // Build a human-readable message based on the situation
  let message;
  if (lecturesNeeded === 0) {
    message = 'You are already at or above the 75% threshold. No additional lectures needed!';
  } else if (!isPossible) {
    message = `You only have ${remainingLectures} lecture(s) left, which will bring your attendance up to ${bestPossibleAttendance}%. Reaching 75% is not possible this semester.`;
  } else {
    message = `That's approximately ${lecturesPerDayRequired} lecture(s) per working day. You have ${remainingLectures} lecture(s) remaining — <b> attending all of them will take you to ${bestPossibleAttendance}% .`;
  }

  return {
    status: 'success',
    resultType: 'below',
    inputMode: 'exact',

    // Lecture & day counts
    lecturesNeeded,
    daysNeeded,
    bunkAllowed: 0,         // Can't bunk when you're below 75%
    daysBunkAllowed: 0,     // Can't bunk when you're below 75%
    safeBuffer: 0,

    lecturesPerDayRequired: isPossible ? lecturesPerDayRequired : null,
    isPossible,
    message,

    breakdown: {
      totalLectures,
      lecturesTillToday,
      remainingLectures,
      remainingWorkingDays,
      attendedLectures: attended,
      currentAttendance,
      projectedAttendance,
      bestPossibleAttendance,
      deficit: parseFloat((TARGET_PERCENT * 100 - currentAttendance).toFixed(2)),
    },
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// ABOVE 75%: Student can afford to skip some lectures
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Calculates how many lectures a student (above 75%) can safely skip.
 *
 * Key outputs:
 *  - bunkAllowed: max lectures they can skip and still stay at 75%
 *  - daysBunkAllowed: how many full days that translates to (rounded DOWN)
 *  - safeBuffer: a conservative recommendation (70% of bunkAllowed)
 */
function calculateAbove(attended, totalLectures, remainingLectures, remainingWorkingDays, lecturesPerDay, currentAttendance, lecturesTillToday) {

  // How many lectures can be skipped while staying at exactly 75%
  // Formula: (alreadyAttended + remainingLectures) - (0.75 * totalLectures)
  const rawBunk = (attended + remainingLectures) - (TARGET_PERCENT * totalLectures);
  const bunkAllowed = Math.max(0, Math.floor(rawBunk));

  // Safe buffer: recommend only 70-80% of max bunk for a safety cushion
  const safeBufferLow = Math.floor(bunkAllowed * 0.7);
  const safeBufferHigh = Math.floor(bunkAllowed * 0.8);
  const safeBuffer = safeBufferLow;

  // What attendance % will they have after skipping the max allowed lectures
  const projectedAfterBunk = totalLectures > 0
    ? parseFloat((((attended + remainingLectures - bunkAllowed) / totalLectures) * 100).toFixed(2))
    : 0;

  // What attendance % will they reach if they attend ALL remaining lectures
  const bestPossibleAttendance = getBestPossibleAttendance(attended, remainingLectures, totalLectures);

  // Convert lecture count to full days (rounded DOWN — only count complete skippable days)
  const daysBunkAllowed = lecturesPerDay > 0 ? Math.floor(bunkAllowed / lecturesPerDay) : 0;

  // Build a human-readable message
  let message;
  if (bunkAllowed === 0) {
    message = 'You are at the edge — no lectures can be safely skipped. Attend all remaining classes to maintain 75%.';
  } else {
    message = `If you continue your streak and attend all remaining lectures, your attendance will safely reach ${bestPossibleAttendance}%!`;
  }

  return {
    status: 'success',
    resultType: 'above',
    inputMode: 'exact',

    // Lecture & day counts
    lecturesNeeded: 0,      // No additional lectures needed when above 75%
    daysNeeded: 0,          // No additional days needed when above 75%
    bunkAllowed,
    daysBunkAllowed,
    safeBuffer,
    safeBufferRange: { low: safeBufferLow, high: safeBufferHigh },

    lecturesPerDayRequired: 0,
    isPossible: true,
    message,

    breakdown: {
      totalLectures,
      lecturesTillToday,
      remainingLectures,
      remainingWorkingDays,
      attendedLectures: attended,
      currentAttendance,
      projectedAfterMaxBunk: projectedAfterBunk,
      bestPossibleAttendance,
      surplus: parseFloat((currentAttendance - TARGET_PERCENT * 100).toFixed(2)),
    },
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// DISPATCHER: Routes to calculateBelow or calculateAbove based on attendanceType
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Takes a single attendance percentage and routes to the correct calculation.
 * This is called once for 'exact' mode, or twice for 'range' mode (min & max).
 */
function calculateSingle(attendancePercent, attendanceType, lecturesTillToday, remainingLectures, totalLectures, remainingWorkingDays, lecturesPerDay) {

  // Convert percentage to actual lecture count
  const attended = getAttendedCount(attendancePercent, lecturesTillToday);
  const currentAttendance = getCurrentAttendance(attended, lecturesTillToday);

  // Route to the appropriate calculation
  if (attendanceType === 'below') {
    return calculateBelow(attended, totalLectures, remainingLectures, remainingWorkingDays, lecturesPerDay, currentAttendance, lecturesTillToday);
  }
  return calculateAbove(attended, totalLectures, remainingLectures, remainingWorkingDays, lecturesPerDay, currentAttendance, lecturesTillToday);
}


// ─────────────────────────────────────────────────────────────────────────────
// RANGE HELPER: Combines min/max results into a single range response
// ─────────────────────────────────────────────────────────────────────────────

/**
 * When user provides a range (e.g. 60-65%), we calculate for BOTH the min and max.
 * - "safe" = worst-case scenario (uses the LOWER attendance %)
 * - "optimistic" = best-case scenario (uses the HIGHER attendance %)
 *
 * The safeResult (min) is used for isPossible, message, and other single-value fields
 * because we want to show the conservative estimate.
 */
function buildRangeResult(resultMin, resultMax, attendanceType, totalLectures, lecturesTillToday, remainingLectures, remainingWorkingDays, min, max) {

  const safeResult = resultMin;

  return {
    status: 'success',
    resultType: attendanceType,
    inputMode: 'range',

    // For "below": lectures/days needed shown as range (safe vs optimistic)
    lecturesNeeded: attendanceType === 'below'
      ? { safe: resultMin.lecturesNeeded, optimistic: resultMax.lecturesNeeded }
      : safeResult.lecturesNeeded,
    daysNeeded: attendanceType === 'below'
      ? { safe: resultMin.daysNeeded, optimistic: resultMax.daysNeeded }
      : safeResult.daysNeeded,

    // For "above": bunk allowed shown as range (safe vs optimistic)
    bunkAllowed: attendanceType === 'above'
      ? { safe: resultMin.bunkAllowed, optimistic: resultMax.bunkAllowed }
      : safeResult.bunkAllowed,
    daysBunkAllowed: attendanceType === 'above'
      ? { safe: resultMin.daysBunkAllowed, optimistic: resultMax.daysBunkAllowed }
      : safeResult.daysBunkAllowed,
    safeBuffer: attendanceType === 'above'
      ? { safe: resultMin.safeBuffer, optimistic: resultMax.safeBuffer }
      : safeResult.safeBuffer,

    // Single-value fields use the safe (worst-case) result
    lecturesPerDayRequired: safeResult.lecturesPerDayRequired,
    isPossible: safeResult.isPossible,
    message: safeResult.message,

    breakdown: {
      totalLectures,
      lecturesTillToday,
      remainingLectures,
      remainingWorkingDays,
      attendedLectures: safeResult.breakdown.attendedLectures,
      currentAttendance: safeResult.breakdown.currentAttendance,
      bestPossibleAttendance: safeResult.breakdown.bestPossibleAttendance,
      attendanceRange: { min, max },
    },
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// MAIN ENTRY POINT: Called by the API route handler
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Main calculation function. Receives the full user input and returns the result.
 *
 * Flow:
 *  1. Validate dates (semester must be in progress)
 *  2. Count total, past, and future lectures
 *  3. For 'exact' mode → call calculateSingle() once
 *  4. For 'range' mode → call calculateSingle() for min & max, then combine with buildRangeResult()
 */
function calculate(input) {
  const {
    lecturesPerDay,
    workingDays,
    attendanceType,
    inputMode,
    attendanceValue,
    semesterStart,
    semesterEnd,
    lab: rawLab,
    holidays,
  } = input;

  // Use provided date or default to today
  const today = input.currentDate || formatDate(new Date());

  // ── Date validation ──
  if (today < semesterStart) {
    return {
      status: 'error',
      message: "Semester hasn't started yet. Current date is before the semester start date.",
    };
  }
  if (today > semesterEnd) {
    return {
      status: 'error',
      message: 'Semester has already ended. Current date is after the semester end date.',
    };
  }

  // ── Normalize lab config ──
  const lab = rawLab && rawLab.enabled
    ? { enabled: true, days: rawLab.days, slotsConsumed: rawLab.slotsConsumed, equivalent: rawLab.equivalent }
    : { enabled: false, days: [], slotsConsumed: 0, equivalent: 0 };

  const holidaySet = new Set(holidays || []);

  // ── Count lectures across different time periods ──

  // Total lectures in the entire semester
  const allWorkingDates = getWorkingDates(semesterStart, semesterEnd, workingDays, holidaySet);
  const totalLectures = calculateLectures(allWorkingDates, lecturesPerDay, lab);

  if (totalLectures === 0) {
    return {
      status: 'error',
      message: 'Invalid dates or lecture configuration — total lectures computed to 0.',
    };
  }

  // Lectures from semester start up to today
  const pastWorkingDates = getWorkingDates(semesterStart, today, workingDays, holidaySet);
  const lecturesTillToday = calculateLectures(pastWorkingDates, lecturesPerDay, lab);

  // Lectures from tomorrow until semester end
  const tomorrowDate = new Date(parseDate(today));
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowStr = formatDate(tomorrowDate);

  const futureWorkingDates = getWorkingDates(tomorrowStr, semesterEnd, workingDays, holidaySet);
  const remainingLectures = calculateLectures(futureWorkingDates, lecturesPerDay, lab);
  const remainingWorkingDays = futureWorkingDates.length;

  // ── Route to exact or range calculation ──

  if (inputMode === 'exact') {
    // Single attendance value → one calculation
    return calculateSingle(
      attendanceValue,
      attendanceType,
      lecturesTillToday,
      remainingLectures,
      totalLectures,
      remainingWorkingDays,
      lecturesPerDay,
    );
  }

  // Range mode (e.g. 60-65%) → calculate for both ends, then combine
  const { min, max } = attendanceValue;
  const resultMin = calculateSingle(min, attendanceType, lecturesTillToday, remainingLectures, totalLectures, remainingWorkingDays, lecturesPerDay);
  const resultMax = calculateSingle(max, attendanceType, lecturesTillToday, remainingLectures, totalLectures, remainingWorkingDays, lecturesPerDay);

  return buildRangeResult(resultMin, resultMax, attendanceType, totalLectures, lecturesTillToday, remainingLectures, remainingWorkingDays, min, max);
}

module.exports = { calculate };
