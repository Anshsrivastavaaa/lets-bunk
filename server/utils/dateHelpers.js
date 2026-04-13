/**
 * Date helper utilities for attendance calculations.
 * All dates are handled as plain YYYY-MM-DD strings to avoid timezone issues.
 */

/**
 * Parse a "YYYY-MM-DD" string into a local-midnight Date object.
 * @param {string} dateStr - Date string in YYYY-MM-DD format
 * @returns {Date}
 */
function parseDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/**
 * Format a Date object to "YYYY-MM-DD".
 * @param {Date} date
 * @returns {string}
 */
function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Iterate dates from startStr to endStr (inclusive) and return all that match
 * the workingDays filter and are not in the holidays set.
 *
 * @param {string} startStr - "YYYY-MM-DD"
 * @param {string} endStr   - "YYYY-MM-DD"
 * @param {number[]} workingDays - Array of 0-6 (0=Sunday)
 * @param {Set<string>} holidaySet - Set of "YYYY-MM-DD" strings
 * @returns {{ date: Date, dayOfWeek: number }[]}
 */
function getWorkingDates(startStr, endStr, workingDays, holidaySet) {
  const start = parseDate(startStr);
  const end = parseDate(endStr);
  const workingSet = new Set(workingDays);
  const results = [];

  const cursor = new Date(start);
  while (cursor <= end) {
    const dow = cursor.getDay(); // 0=Sunday
    const dateKey = formatDate(cursor);
    if (workingSet.has(dow) && !holidaySet.has(dateKey)) {
      results.push({ date: new Date(cursor), dayOfWeek: dow });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return results;
}

/**
 * Calculate the total lecture count over a set of working dates,
 * factoring in lab adjustments.
 *
 * Labs are ADDITIVE — they add lecture equivalents on top of regular lectures.
 * Example: 6 lectures/day + 1 lab (equivalent=2) = 8 total on lab days.
 *
 * @param {{ date: Date, dayOfWeek: number }[]} workingDates
 * @param {number} lecturesPerDay
 * @param {{ enabled: boolean, days: number[], slotsConsumed: number, equivalent: number }} lab
 * @returns {number}
 */
function calculateLectures(workingDates, lecturesPerDay, lab) {
  const labDaySet = lab.enabled ? new Set(lab.days) : new Set();
  let total = 0;

  for (const { dayOfWeek } of workingDates) {
    let dayLectures = lecturesPerDay;

    if (lab.enabled && labDaySet.has(dayOfWeek)) {
      // Labs are additive: add the lab equivalent ON TOP of regular lectures
      // slotsConsumed tracks how many time-slots the lab takes (for scheduling),
      // but the lecture count increases by the full lab equivalent value.
      dayLectures += lab.equivalent;
    }

    total += dayLectures;
  }

  return total;
}

module.exports = {
  parseDate,
  formatDate,
  getWorkingDates,
  calculateLectures,
};
