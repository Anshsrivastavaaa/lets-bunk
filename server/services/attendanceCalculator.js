const {
  parseDate,
  formatDate,
  getWorkingDates,
  calculateLectures,
} = require('../utils/dateHelpers');

const TARGET_PERCENT = 0.75;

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

  const today = input.currentDate || formatDate(new Date());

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

  const lab = rawLab && rawLab.enabled
    ? { enabled: true, days: rawLab.days, slotsConsumed: rawLab.slotsConsumed, equivalent: rawLab.equivalent }
    : { enabled: false, days: [], slotsConsumed: 0, equivalent: 0 };

  const holidaySet = new Set(holidays || []);

  const allWorkingDates = getWorkingDates(semesterStart, semesterEnd, workingDays, holidaySet);
  const totalLectures = calculateLectures(allWorkingDates, lecturesPerDay, lab);

  if (totalLectures === 0) {
    return {
      status: 'error',
      message: 'Invalid dates or lecture configuration — total lectures computed to 0.',
    };
  }

  const pastWorkingDates = getWorkingDates(semesterStart, today, workingDays, holidaySet);
  const lecturesTillToday = calculateLectures(pastWorkingDates, lecturesPerDay, lab);

  const tomorrowDate = new Date(parseDate(today));
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowStr = formatDate(tomorrowDate);

  const futureWorkingDates = getWorkingDates(tomorrowStr, semesterEnd, workingDays, holidaySet);
  const remainingLectures = calculateLectures(futureWorkingDates, lecturesPerDay, lab);
  const remainingWorkingDays = futureWorkingDates.length;

  if (inputMode === 'exact') {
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

  const { min, max } = attendanceValue;
  const resultMin = calculateSingle(min, attendanceType, lecturesTillToday, remainingLectures, totalLectures, remainingWorkingDays, lecturesPerDay);
  const resultMax = calculateSingle(max, attendanceType, lecturesTillToday, remainingLectures, totalLectures, remainingWorkingDays, lecturesPerDay);

  const safeResult = resultMin;

  return {
    status: 'success',
    resultType: attendanceType,
    inputMode: 'range',

    lecturesNeeded: attendanceType === 'below'
      ? { safe: resultMin.lecturesNeeded, optimistic: resultMax.lecturesNeeded }
      : safeResult.lecturesNeeded,
    bunkAllowed: attendanceType === 'above'
      ? { safe: resultMin.bunkAllowed, optimistic: resultMax.bunkAllowed }
      : safeResult.bunkAllowed,
    safeBuffer: attendanceType === 'above'
      ? { safe: resultMin.safeBuffer, optimistic: resultMax.safeBuffer }
      : safeResult.safeBuffer,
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

function calculateSingle(
  attendancePercent,
  attendanceType,
  lecturesTillToday,
  remainingLectures,
  totalLectures,
  remainingWorkingDays,
  lecturesPerDay,
) {

  const attended = Math.floor((attendancePercent / 100) * lecturesTillToday);
  const currentAttendance = lecturesTillToday > 0
    ? parseFloat(((attended / lecturesTillToday) * 100).toFixed(2))
    : 0;

  if (attendanceType === 'below') {
    return calculateBelow(attended, totalLectures, remainingLectures, remainingWorkingDays, lecturesPerDay, currentAttendance, lecturesTillToday);
  }

  return calculateAbove(attended, totalLectures, remainingLectures, remainingWorkingDays, lecturesPerDay, currentAttendance, lecturesTillToday);
}

function calculateBelow(attended, totalLectures, remainingLectures, remainingWorkingDays, lecturesPerDay, currentAttendance, lecturesTillToday) {
  const required = TARGET_PERCENT * totalLectures - attended;
  const lecturesNeeded = Math.max(0, Math.ceil(required)); 

  const isPossible = lecturesNeeded <= remainingLectures;
  const lecturesPerDayRequired = remainingWorkingDays > 0
    ? Math.ceil(lecturesNeeded / remainingWorkingDays)
    : (lecturesNeeded > 0 ? Infinity : 0);

  const projectedAttendance = totalLectures > 0
    ? parseFloat((((attended + lecturesNeeded) / totalLectures) * 100).toFixed(2))
    : 0;

  const bestPossibleAttendance = totalLectures > 0
    ? parseFloat((((attended + remainingLectures) / totalLectures) * 100).toFixed(2))
    : 0;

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
    lecturesNeeded,
    bunkAllowed: 0,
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

function calculateAbove(attended, totalLectures, remainingLectures, remainingWorkingDays, lecturesPerDay, currentAttendance, lecturesTillToday) {
  const rawBunk = (attended + remainingLectures) - (TARGET_PERCENT * totalLectures);
  const bunkAllowed = Math.max(0, Math.floor(rawBunk)); 

  const safeBufferLow = Math.floor(bunkAllowed * 0.7);
  const safeBufferHigh = Math.floor(bunkAllowed * 0.8);
  const safeBuffer = safeBufferLow; 

  const projectedAfterBunk = totalLectures > 0
    ? parseFloat((((attended + remainingLectures - bunkAllowed) / totalLectures) * 100).toFixed(2))
    : 0;

  const bestPossibleAttendance = totalLectures > 0
    ? parseFloat((((attended + remainingLectures) / totalLectures) * 100).toFixed(2))
    : 0;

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
    lecturesNeeded: 0,
    bunkAllowed,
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

module.exports = { calculate };
