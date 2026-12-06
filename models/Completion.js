const mongoose = require('mongoose');

// One document per habit per completed date.
const completionSchema = new mongoose.Schema(
  {
    habit: { type: mongoose.Schema.Types.ObjectId, ref: 'Habit', required: true, index: true },
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  },
  { timestamps: true }
);

// Database-level guarantee: no duplicate completion for the same habit on the same date.
completionSchema.index({ habit: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Completion', completionSchema);
