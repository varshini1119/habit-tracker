const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema({
  name: { type: String, required: true },
  completedCount: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  lastCompletedDate: { type: Date }
});

module.exports = mongoose.model('Habit', habitSchema);
