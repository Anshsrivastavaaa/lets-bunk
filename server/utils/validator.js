/**
 * Validates the request body for POST /calculate.
 * Returns an object { valid: boolean, error?: string }.
 */
function validateInput(body) {
  const {
    collegeType,
    lecturesPerDay,
    workingDays,
    attendanceType,
    inputMode,
    attendanceValue,
    semesterStart,
    semesterEnd,
    lab,
    holidays,
  } = body;

  // Required fields
  if (!collegeType || !['dy_patil', 'other'].includes(collegeType)) {
    return { valid: false, error: 'Invalid or missing "collegeType". Must be "dy_patil" or "other".' };
  }

  if (typeof lecturesPerDay !== 'number' || lecturesPerDay < 1 || !Number.isInteger(lecturesPerDay)) {
    return { valid: false, error: '"lecturesPerDay" must be a positive integer.' };
  }

  if (!Array.isArray(workingDays) || workingDays.length === 0) {
    return { valid: false, error: '"workingDays" must be a non-empty array of day numbers (0-6).' };
  }
  for (const d of workingDays) {
    if (typeof d !== 'number' || d < 0 || d > 6 || !Number.isInteger(d)) {
      return { valid: false, error: '"workingDays" values must be integers 0-6.' };
    }
  }

  if (!attendanceType || !['above', 'below'].includes(attendanceType)) {
    return { valid: false, error: '"attendanceType" must be "above" or "below".' };
  }

  if (!inputMode || !['exact', 'range'].includes(inputMode)) {
    return { valid: false, error: '"inputMode" must be "exact" or "range".' };
  }

  // Attendance value validation
  if (inputMode === 'exact') {
    if (typeof attendanceValue !== 'number' || attendanceValue < 0 || attendanceValue > 100) {
      return { valid: false, error: '"attendanceValue" must be a number between 0 and 100 for exact mode.' };
    }
  } else if (inputMode === 'range') {
    if (
      typeof attendanceValue !== 'object' ||
      attendanceValue === null ||
      typeof attendanceValue.min !== 'number' ||
      typeof attendanceValue.max !== 'number'
    ) {
      return { valid: false, error: '"attendanceValue" must be an object { min, max } for range mode.' };
    }
    if (attendanceValue.min < 0 || attendanceValue.max > 100 || attendanceValue.min > attendanceValue.max) {
      return { valid: false, error: '"attendanceValue" range must satisfy 0 ≤ min ≤ max ≤ 100.' };
    }
  }

  // Date validation
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!semesterStart || !dateRegex.test(semesterStart)) {
    return { valid: false, error: '"semesterStart" must be in YYYY-MM-DD format.' };
  }
  if (!semesterEnd || !dateRegex.test(semesterEnd)) {
    return { valid: false, error: '"semesterEnd" must be in YYYY-MM-DD format.' };
  }

  // Lab validation
  if (lab !== undefined && lab !== null) {
    if (typeof lab !== 'object') {
      return { valid: false, error: '"lab" must be an object.' };
    }
    if (typeof lab.enabled !== 'boolean') {
      return { valid: false, error: '"lab.enabled" must be a boolean.' };
    }
    if (lab.enabled) {
      if (!Array.isArray(lab.days) || lab.days.length === 0) {
        return { valid: false, error: '"lab.days" must be a non-empty array when labs are enabled.' };
      }
      for (const d of lab.days) {
        if (typeof d !== 'number' || d < 0 || d > 6 || !Number.isInteger(d)) {
          return { valid: false, error: '"lab.days" values must be integers 0-6.' };
        }
      }
      if (typeof lab.slotsConsumed !== 'number' || lab.slotsConsumed < 0) {
        return { valid: false, error: '"lab.slotsConsumed" must be a non-negative number.' };
      }
      if (typeof lab.equivalent !== 'number' || lab.equivalent < 0) {
        return { valid: false, error: '"lab.equivalent" must be a non-negative number.' };
      }
    }
  }

  // Holidays validation
  if (holidays !== undefined && holidays !== null) {
    if (!Array.isArray(holidays)) {
      return { valid: false, error: '"holidays" must be an array of date strings.' };
    }
    for (const h of holidays) {
      if (!dateRegex.test(h)) {
        return { valid: false, error: `Invalid holiday date format: "${h}". Must be YYYY-MM-DD.` };
      }
    }
  }

  return { valid: true };
}

module.exports = { validateInput };
