
function parseDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getWorkingDates(startStr, endStr, workingDays, holidaySet) {
  const start = parseDate(startStr);
  const end = parseDate(endStr);
  const workingSet = new Set(workingDays);
  const results = [];

  const cursor = new Date(start);
  while (cursor <= end) {
    const dow = cursor.getDay(); 
    const dateKey = formatDate(cursor);
    if (workingSet.has(dow) && !holidaySet.has(dateKey)) {
      results.push({ date: new Date(cursor), dayOfWeek: dow });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return results;
}

function calculateLectures(workingDates, lecturesPerDay, lab) {
  const labDaySet = lab.enabled ? new Set(lab.days) : new Set();
  let total = 0;

  for (const { dayOfWeek } of workingDates) {
    let dayLectures = lecturesPerDay;

    if (lab.enabled && labDaySet.has(dayOfWeek)) {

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
