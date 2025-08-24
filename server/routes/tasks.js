const express = require('express');
const Task = require('../models/Task');
const router = express.Router();

// Get all tasks for logged in user
router.get('/', async (req, res) => {
  const tasks = await Task.find({ user: req.user.id });
  res.json(tasks);
});

// Add task
router.post('/', async (req, res) => {
  const task = new Task({ title: req.body.title, user: req.user.id });
  await task.save();
  res.json(task);
});

// Update task
router.put('/:id', async (req, res) => {
  const { title, completed } = req.body;
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { title, completed },
    { new: true }
  );
  res.json(task);
});

// Delete task
router.delete('/:id', async (req, res) => {
  await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  res.json({ message: "Task deleted" });
});

module.exports = router;