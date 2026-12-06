const { addDays, weekStart } = require('./dates');

// Daily habits: streak counts consecutive days. Weekly habits: consecutive weeks (Mon-Sun)
// that contain at least one completion. A streak stays alive until the current period ends,
// so not having completed *yet today* (or this week) does not reset it.
function periodKeys(frequency, dates) {
  const keys = frequency === 'Weekly' ? dates.map(weekStart) : dates;
  return new Set(keys);
}

function currentStreak(frequency, dates, today) {
  const step = frequency === 'Weekly' ? 7 : 1;
  const keys = periodKeys(frequency, dates);
  const thisPeriod = frequency === 'Weekly' ? weekStart(today) : today;
  let cursor = keys.has(thisPeriod) ? thisPeriod : addDays(thisPeriod, -step);
  let count = 0;
  while (keys.has(cursor)) {
    count += 1;
    cursor = addDays(cursor, -step);
  }
  return count;
}

function longestStreak(frequency, dates) {
  const step = frequency === 'Weekly' ? 7 : 1;
  const sorted = [...periodKeys(frequency, dates)].sort();
  let best = 0;
  let run = 0;
  let prev = null;
  for (const key of sorted) {
    run = prev !== null && addDays(prev, step) === key ? run + 1 : 1;
    best = Math.max(best, run);
    prev = key;
  }
  return best;
}

module.exports = { currentStreak, longestStreak };
