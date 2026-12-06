const assert = require('assert');
const { currentStreak, longestStreak } = require('../utils/streak');
const { weekStart, addDays, isValidDate } = require('../utils/dates');

// Dates (2026-12-05 is a Saturday)
assert.strictEqual(weekStart('2026-12-05'), '2026-11-30');
assert.strictEqual(weekStart('2026-11-30'), '2026-11-30');
assert.strictEqual(addDays('2026-12-31', 1), '2027-01-01');
assert.ok(isValidDate('2026-02-28') && !isValidDate('2026-02-30') && !isValidDate('12-05-2026'));

// Daily streak
const today = '2026-12-05';
assert.strictEqual(currentStreak('Daily', [], today), 0);
assert.strictEqual(currentStreak('Daily', ['2026-12-05', '2026-12-04', '2026-12-03'], today), 3);
assert.strictEqual(currentStreak('Daily', ['2026-12-04', '2026-12-03'], today), 2, 'alive until today ends');
assert.strictEqual(currentStreak('Daily', ['2026-12-03'], today), 0, 'missed yesterday');
assert.strictEqual(longestStreak('Daily', ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-05']), 3);

// Weekly streak
assert.strictEqual(currentStreak('Weekly', ['2026-12-02', '2026-11-26', '2026-11-17'], today), 3);
assert.strictEqual(currentStreak('Weekly', ['2026-11-26', '2026-11-17'], today), 2, 'this week not yet done');
assert.strictEqual(currentStreak('Weekly', ['2026-11-10'], today), 0);
assert.strictEqual(longestStreak('Weekly', ['2026-11-03', '2026-11-10', '2026-11-12', '2026-11-24']), 2);

console.log('All logic tests passed');
