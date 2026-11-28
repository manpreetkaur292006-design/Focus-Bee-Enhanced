const Task = require("../models/Task");
const AppError = require("../utils/AppError");
const asyncHandler = require("../middleware/asyncHandler");
const events = require("../utils/events");

// GET /api/tasks
const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: 1 });
  res.status(200).json({ success: true, count: tasks.length, data: tasks });
});

// POST /api/tasks
const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({ user: req.user._id, text: req.body.text });
  res.status(201).json({ success: true, data: task });
});

// PUT /api/tasks/:id
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) throw new AppError("Task not found", 404);

  if (req.body.text !== undefined) task.text = req.body.text;
  if (req.body.completed !== undefined) {
    task.completed = Boolean(req.body.completed);
    task.completedAt = task.completed ? new Date() : null;
  }
  await task.save();

  events.emit("tasks:changed", { userId: String(req.user._id) });
  res.status(200).json({ success: true, data: task });
});

// DELETE /api/tasks/:id
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!task) throw new AppError("Task not found", 404);

  res.status(200).json({ success: true, message: "Task deleted" });
});

module.exports = { getTasks, createTask, updateTask, deleteTask };
