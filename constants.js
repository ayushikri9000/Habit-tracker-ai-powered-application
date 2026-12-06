export const CATEGORIES = ['Health', 'Fitness', 'Education', 'Productivity', 'Personal', 'Other'];
export const FREQUENCIES = ['Daily', 'Weekly'];

// Soft tints per category (background, text)
export const CATEGORY_COLORS = {
  Health: ['#DDF0E4', '#2F6B47'],
  Fitness: ['#FCE6D6', '#8A4B22'],
  Education: ['#DCE9F7', '#2C5A88'],
  Productivity: ['#F5EBC9', '#7A6217'],
  Personal: ['#EBDDF3', '#6A3F85'],
  Other: ['#E8ECE8', '#52605A'],
};

export function motivation({ totalHabits, dueToday, completedToday, currentStreak }) {
  if (!totalHabits) return 'Start small. One habit, done today, is a real beginning.';
  if (!dueToday) return 'Nothing is due yet. Your habits begin on their start dates.';
  if (completedToday === dueToday) return 'Everything is done for today. Rest well, and see you tomorrow.';
  if (completedToday === 0) return currentStreak > 0
    ? `Your ${currentStreak}-day streak is waiting. One habit keeps it going.`
    : 'A fresh day. Pick the easiest habit and begin there.';
  const left = dueToday - completedToday;
  return `${left} ${left === 1 ? 'habit' : 'habits'} left today. You are already moving.`;
}
