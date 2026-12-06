const Habit = require('../models/Habit');
const Completion = require('../models/Completion');
const { diffDays, weekStart } = require('./dates');
const { currentStreak, longestStreak } = require('./streak');

// How many completions a habit "should" have by today (used for completion rates).
function expectedCount(habit, today) {
  if (habit.startDate > today) return 0;
  if (habit.frequency === 'Weekly') {
    return Math.floor(diffDays(weekStart(habit.startDate), weekStart(today)) / 7) + 1;
  }
  return diffDays(habit.startDate, today) + 1;
}

function computeStats(habit, dates, today) {
  const thisWeek = weekStart(today);
  const isDone =
    habit.frequency === 'Weekly'
      ? dates.some((d) => weekStart(d) === thisWeek)
      : dates.includes(today);
  const expected = expectedCount(habit, today);
  return {
    started: habit.startDate <= today,
    isDone,
    currentStreak: currentStreak(habit.frequency, dates, today),
    longestStreak: longestStreak(habit.frequency, dates),
    totalCompletions: dates.length,
    expected,
    completionRate: expected ? Math.min(100, Math.round((dates.length / expected) * 100)) : 0,
  };
}

async function loadHabitsWithStats(today) {
  const habits = await Habit.find().sort({ createdAt: -1 }).lean();
  const completions = await Completion.find({ habit: { $in: habits.map((h) => h._id) } })
    .select('habit date')
    .lean();

  const byHabit = new Map();
  for (const c of completions) {
    const key = String(c.habit);
    if (!byHabit.has(key)) byHabit.set(key, []);
    byHabit.get(key).push(c.date);
  }

  const enriched = habits.map((h) => ({
    ...h,
    ...computeStats(h, byHabit.get(String(h._id)) || [], today),
  }));
  return { habits: enriched, completionsByHabit: byHabit };
}

module.exports = { computeStats, loadHabitsWithStats, expectedCount };
