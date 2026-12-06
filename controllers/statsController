const { addDays, resolveDate } = require('../utils/dates');
const { loadHabitsWithStats } = require('../utils/habitStats');

const pct = (num, den) => (den ? Math.round((num / den) * 100) : 0);

// GET /api/stats/dashboard
exports.getDashboard = async (req, res) => {
  const today = resolveDate(req);
  const { habits } = await loadHabitsWithStats(today);

  const due = habits.filter((h) => h.started);
  const completedToday = due.filter((h) => h.isDone).length;
  const totalCompletions = habits.reduce((sum, h) => sum + h.totalCompletions, 0);
  const totalExpected = habits.reduce((sum, h) => sum + h.expected, 0);

  res.json({
    today,
    totalHabits: habits.length,
    dueToday: due.length,
    completedToday,
    pendingToday: due.length - completedToday,
    todayPercentage: pct(completedToday, due.length),
    overallPercentage: Math.min(100, pct(totalCompletions, totalExpected)),
    currentStreak: habits.reduce((best, h) => Math.max(best, h.currentStreak), 0),
    habits,
  });
};

// GET /api/stats/progress
exports.getProgress = async (req, res) => {
  const today = resolveDate(req);
  const { habits, completionsByHabit } = await loadHabitsWithStats(today);

  const dailyHabits = habits.filter((h) => h.frequency === 'Daily');
  const last7Days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const date = addDays(today, -i);
    const active = dailyHabits.filter((h) => h.startDate <= date);
    const completed = active.filter((h) => (completionsByHabit.get(String(h._id)) || []).includes(date)).length;
    last7Days.push({ date, due: active.length, completed, percentage: pct(completed, active.length) });
  }

  const weekDue = last7Days.reduce((s, d) => s + d.due, 0);
  const weekDone = last7Days.reduce((s, d) => s + d.completed, 0);
  const dueNow = habits.filter((h) => h.started);
  const doneNow = dueNow.filter((h) => h.isDone).length;
  const weeklyHabits = habits.filter((h) => h.frequency === 'Weekly' && h.started);

  res.json({
    today,
    totalHabits: habits.length,
    totalCompletions: habits.reduce((s, h) => s + h.totalCompletions, 0),
    daily: { due: dueNow.length, completed: doneNow, percentage: pct(doneNow, dueNow.length) },
    weekly: {
      completed: weekDone,
      due: weekDue,
      percentage: pct(weekDone, weekDue),
      weeklyHabitsDue: weeklyHabits.length,
      weeklyHabitsDone: weeklyHabits.filter((h) => h.isDone).length,
    },
    last7Days,
    habitStreaks: habits
      .map((h) => ({
        _id: h._id,
        name: h.name,
        category: h.category,
        frequency: h.frequency,
        currentStreak: h.currentStreak,
        longestStreak: h.longestStreak,
        totalCompletions: h.totalCompletions,
        completionRate: h.completionRate,
      }))
      .sort((a, b) => b.currentStreak - a.currentStreak || b.totalCompletions - a.totalCompletions),
  });
};
