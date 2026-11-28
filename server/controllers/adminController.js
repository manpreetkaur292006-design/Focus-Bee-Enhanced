const User = require("../models/User");
const Task = require("../models/Task");
const Session = require("../models/Session");
const AppError = require("../utils/AppError");
const asyncHandler = require("../middleware/asyncHandler");

// GET /api/admin/overview
const getOverview = asyncHandler(async (req, res) => {
  const [users, tasks, sessions, focus] = await Promise.all([
    User.countDocuments(),
    Task.countDocuments(),
    Session.countDocuments({ focusSeconds: { $gt: 0 } }),
    Session.aggregate([{ $group: { _id: null, total: { $sum: "$focusSeconds" } } }]),
  ]);

  res.status(200).json({
    success: true,
    data: {
      users,
      tasks,
      sessions,
      focusMinutes: Math.floor(((focus[0] && focus[0].total) || 0) / 60),
    },
  });
});

// GET /api/admin/users
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("name email role createdAt").sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: users.length, data: users });
});

// PUT /api/admin/users/:id/role
const setRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!["user", "admin"].includes(role)) {
    throw new AppError("role must be user or admin", 400);
  }
  if (String(req.params.id) === String(req.user._id)) {
    throw new AppError("You cannot change your own role", 400);
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true, runValidators: true }
  ).select("name email role createdAt");
  if (!user) throw new AppError("User not found", 404);

  res.status(200).json({ success: true, data: user });
});

// DELETE /api/admin/users/:id
const deleteUser = asyncHandler(async (req, res) => {
  if (String(req.params.id) === String(req.user._id)) {
    throw new AppError("You cannot delete your own account", 400);
  }

  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) throw new AppError("User not found", 404);

  await Promise.all([
    Task.deleteMany({ user: user._id }),
    Session.deleteMany({ user: user._id }),
  ]);

  res.status(200).json({ success: true, message: "User and their data deleted" });
});

module.exports = { getOverview, getUsers, setRole, deleteUser };
