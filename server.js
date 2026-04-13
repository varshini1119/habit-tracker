const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Habit = require('./models/Habit');

const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/habitDB')
  .then(() => console.log('MongoDB connected to habitDB'))
  .catch(err => console.error(err));

// ================= ROUTES =================

// 📋 Get all habits
app.get('/habits', async (req, res) => {
  try {
    const habits = await Habit.find();
    res.json(habits);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch habits' });
  }
});

// ➕ Add habit
app.post('/habits', async (req, res) => {
  try {
    const habit = new Habit({
      name: req.body.name,
      completedCount: 0,
      streak: 0,
      lastCompletedDate: null
    });

    await habit.save();
    res.json(habit);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add habit' });
  }
});

// ✅ Complete habit (REAL streak logic)
app.post('/habits/:id/complete', async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);
    if (!habit) return res.status(404).json({ error: 'Habit not found' });

    const today = new Date();
    today.setHours(0,0,0,0);

    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    if (habit.lastCompletedDate) {
      const lastDate = new Date(habit.lastCompletedDate);
      lastDate.setHours(0,0,0,0);

      if (lastDate.getTime() === today.getTime()) {
        return res.json(habit); // already completed today
      }

      if (lastDate.getTime() === yesterday.getTime()) {
        habit.streak += 1; // continue streak
      } else {
        habit.streak = 1; // reset streak
      }
    } else {
      habit.streak = 1;
    }

    habit.completedCount += 1;
    habit.lastCompletedDate = new Date();

    await habit.save();
    res.json(habit);

  } catch (err) {
    res.status(500).json({ error: 'Failed to complete habit' });
  }
});

// ❌ Delete habit
app.delete('/habits/:id', async (req, res) => {
  try {
    await Habit.findByIdAndDelete(req.params.id);
    res.json({ message: 'Habit deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete habit' });
  }
});

// 🚀 Start server
app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
