const Session = require("../models/Session");
const asyncHandler = require("../middleware/asyncHandler");
const events = require("../utils/events");

// POST /api/sessions
const createSession = asyncHandler(async (req, res) => {
  const { day, focusSeconds, breakSeconds, distractions, completed } = req.body;
  const dist = Number(distractions) || 0;

  const session = await Session.create({
    user: req.user._id,
    day,
    focusSeconds,
    breakSeconds,
    distractions: dist,
    completed: completed === undefined ? true : Boolean(completed),
    score: Math.max(100 - dist * 10, 0),
  });

  events.emit("session:saved", { userId: String(req.user._id), session });
  res.status(201).json({ success: true, data: session });
});

// GET /api/sessions?limit=10
const getSessions = asyncHandler(async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 20, 100);
  const sessions = await Session.find({
    user: req.user._id,
    focusSeconds: { $gt: 0 },
  })
    .sort({ createdAt: -1 })
    .limit(limit);

  res.status(200).json({ success: true, count: sessions.length, data: sessions });
});

// DELETE /api/sessions  (clears the logged-in user's history)
const clearSessions = asyncHandler(async (req, res) => {
  const result = await Session.deleteMany({ user: req.user._id });
  events.emit("stats:changed", { userId: String(req.user._id) });
  res.status(200).json({
    success: true,
    message: `Removed ${result.deletedCount} records`,
  });
});

module.exports = { createSession, getSessions, clearSessions };
