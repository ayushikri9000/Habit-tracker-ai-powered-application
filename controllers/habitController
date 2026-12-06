const Habit = require('../models/Habit');
const Completion = require('../models/Completion');
const { addDays, resolveDate, serverToday, weekStart } = require('../utils/dates');
const { computeStats, loadHabitsWithStats } = require('../utils/habitStats');

const httpError = (status, message) => Object.assign(new Error(message), { status });
const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));

const getHabitOr404 = async (id) => {
  const habit = await Habit.findById(id);
  if (!habit) throw httpError(404, 'Habit not found');
  return habit;
};

// POST /api/habits
exports.createHabit = async (req, res) => {
  const habit = await Habit.create(
    pick(req.body, ['name', 'description', 'category', 'frequency', 'startDate'])
  );
  res.status(201).json(habit);
};

// GET /api/habits
exports.getHabits = async (req, res) => {
  const today = resolveDate(req);
  const { habits } = await loadHabitsWithStats(today);
  res.json(habits);
};

// GET /api/habits/:id
exports.getHabit = async (req, res) => {
  const today = resolveDate(req);
  const habit = await getHabitOr404(req.params.id);
  const completions = await Completion.find({ habit: habit._id }).select('date').sort({ date: -1 }).lean();
  const history = completions.map((c) => c.date);
  const stats = computeStats(habit, history, today);
  res.json({ habit, history, stats });
};

// PUT /api/habits/:id
exports.updateHabit = async (req, res) => {
  const habit = await getHabitOr404(req.params.id);
  habit.set(pick(req.body, ['name', 'description', 'category', 'frequency', 'startDate']));
  await habit.save(); // runs schema validators
  res.json(habit);
};

// DELETE /api/habits/:id
exports.deleteHabit = async (req, res) => {
  const habit = await getHabitOr404(req.params.id);
  await Completion.deleteMany({ habit: habit._id });
  await habit.deleteOne();
  res.json({ message: 'Habit deleted', id: habit._id });
};

// POST /api/habits/:id/complete   body: { date?: "YYYY-MM-DD" }
exports.markComplete = async (req, res) => {
  const date = resolveDate(req);
  const habit = await getHabitOr404(req.params.id);

  if (date > addDays(serverToday(), 1)) throw httpError(400, 'Cannot complete a habit for a future date');
  if (date < habit.startDate) throw httpError(400, `This habit starts on ${habit.startDate}`);

  if (habit.frequency === 'Weekly') {
    const ws = weekStart(date);
    const existing = await Completion.findOne({
      habit: habit._id,
      date: { $gte: ws, $lte: addDays(ws, 6) },
    }).lean();
    if (existing) {
      return res.status(existing.date === date ? 200 : 409).json({
        message: 'Already completed this week',
        date: existing.date,
        alreadyCompleted: true,
      });
    }
  }

  try {
    const result = await Completion.updateOne(
      { habit: habit._id, date },
      { $setOnInsert: { habit: habit._id, date } },
      { upsert: true }
    );
    const created = result.upsertedCount > 0;
    res.status(created ? 201 : 200).json({
      message: created ? 'Marked as complete' : 'Already completed',
      date,
      alreadyCompleted: !created,
    });
  } catch (err) {
    // Two simultaneous requests can race on the unique index: treat as already completed.
    if (err.code === 11000) return res.status(200).json({ message: 'Already completed', date, alreadyCompleted: true });
    throw err;
  }
};

// DELETE /api/habits/:id/complete?date=YYYY-MM-DD
exports.undoComplete = async (req, res) => {
  const date = resolveDate(req);
  const habit = await getHabitOr404(req.params.id);

  const filter =
    habit.frequency === 'Weekly'
      ? { habit: habit._id, date: { $gte: weekStart(date), $lte: addDays(weekStart(date), 6) } }
      : { habit: habit._id, date };

  const result = await Completion.deleteMany(filter);
  if (result.deletedCount === 0) throw httpError(404, 'No completion found to undo');
  res.json({ message: 'Completion removed', date });
};
