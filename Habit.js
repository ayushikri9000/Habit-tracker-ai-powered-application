const mongoose = require('mongoose');

const CATEGORIES = ['Health', 'Fitness', 'Education', 'Productivity', 'Personal', 'Other'];
const FREQUENCIES = ['Daily', 'Weekly'];

const habitSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Habit name is required'],
      trim: true,
      maxlength: [100, 'Habit name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: { values: CATEGORIES, message: 'Category must be one of: ' + CATEGORIES.join(', ') },
    },
    frequency: {
      type: String,
      required: [true, 'Frequency is required'],
      enum: { values: FREQUENCIES, message: 'Frequency must be Daily or Weekly' },
    },
    // Stored as a calendar date string (YYYY-MM-DD) so day comparisons never depend on time zones.
    startDate: {
      type: String,
      required: [true, 'Start date is required'],
      match: [/^\d{4}-\d{2}-\d{2}$/, 'Start date must be in YYYY-MM-DD format'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Habit', habitSchema);
module.exports.CATEGORIES = CATEGORIES;
module.exports.FREQUENCIES = FREQUENCIES;
