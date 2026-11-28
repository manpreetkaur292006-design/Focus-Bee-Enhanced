const Session = require("../models/Session");
const asyncHandler = require("../middleware/asyncHandler");

// GET /api/hive/leaderboard  -> top 10 hives by bees earned
const getLeaderboard = asyncHandler(async (req, res) => {
  const hasFocus = { $gt: ["$focusSeconds", 0] };

  const rows = await Session.aggregate([
    {
      $group: {
        _id: "$user",
        focusSeconds: { $sum: "$focusSeconds" },
        broken: {
          $sum: {
            $cond: [{ $and: [hasFocus, { $eq: ["$completed", false] }] }, 1, 0],
          },
        },
      },
    },
    { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "u" } },
    { $unwind: "$u" },
    { $project: { name: "$u.name", focusSeconds: 1, broken: 1 } },
  ]);

  const board = rows
    .map((r) => ({
      id: String(r._id),
      name: r.name,
      focusMinutes: Math.floor(r.focusSeconds / 60),
      bees: Math.max(0, Math.floor(r.focusSeconds / 1800) - r.broken),
      isMe: String(r._id) === String(req.user._id),
    }))
    .sort((a, b) => b.bees - a.bees || b.focusMinutes - a.focusMinutes)
    .slice(0, 10)
    .map((r, i) => ({ ...r, rank: i + 1 }));

  res.status(200).json({ success: true, data: board });
});

module.exports = { getLeaderboard };
