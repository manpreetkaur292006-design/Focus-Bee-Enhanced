const mongoose = require("mongoose");
const Session = require("../models/Session");
const User = require("../models/User");
const asyncHandler = require("../middleware/asyncHandler");
const AppError = require("../utils/AppError");
const ACHIEVEMENTS = require("../utils/achievements");
const { getTotals, shiftDay, todayUTC } = require("../services/statsService");

const dayParam = (req) =>
  /^\d{4}-\d{2}-\d{2}$/.test(req.query.day || "") ? req.query.day : todayUTC();

// GET /api/stats/summary?day=YYYY-MM-DD
const getSummary = asyncHandler(async (req, res) => {
  const totals = await getTotals(req.user._id, dayParam(req));
  const user = await User.findById(req.user._id);

  const goalSeconds = user.dailyGoalMinutes * 60;
  const goalProgress = Math.min(100, (totals.today.focusSeconds / goalSeconds) * 100);

  res.status(200).json({
    success: true,
    data: {
      ...totals,
      goal: {
        minutes: user.dailyGoalMinutes,
        progress: goalProgress,
        completed: totals.today.focusSeconds >= goalSeconds,
      },
      achievements: ACHIEVEMENTS.map((a) => ({
        key: a.key,
        icon: a.icon,
        label: a.label,
        description: a.description,
        unlocked: user.achievements.includes(a.key),
      })),
    },
  });
});

// Last 12 months as ["2026-01", ...]
const lastMonths = (today, count) => {
  let year = Number(today.slice(0, 4));
  let month = Number(today.slice(5, 7));
  const result = [];
  for (let i = 0; i < count; i += 1) {
    result.unshift(`${year}-${String(month).padStart(2, "0")}`);
    month -= 1;
    if (month === 0) {
      month = 12;
      year -= 1;
    }
  }
  return result;
};

// GET /api/stats/series?range=week|month|year&day=YYYY-MM-DD
const getSeries = asyncHandler(async (req, res) => {
  const range = req.query.range || "week";
  if (!["week", "month", "year"].includes(range)) {
    throw new AppError("range must be week, month or year", 400);
  }

  const today = dayParam(req);
  let labels;
  let groupKey;
  let startDay;

  if (range === "year") {
    labels = lastMonths(today, 12);
    groupKey = { $substrBytes: ["$day", 0, 7] };
    startDay = `${labels[0]}-01`;
  } else {
    const count = range === "week" ? 7 : 30;
    labels = Array.from({ length: count }, (_, i) => shiftDay(today, i - (count - 1)));
    groupKey = "$day";
    startDay = labels[0];
  }

  const grouped = await Session.aggregate([
    { $match: { user: req.user._id, day: { $gte: startDay } } },
    {
      $group: {
        _id: groupKey,
        focus: { $sum: "$focusSeconds" },
        brk: { $sum: "$breakSeconds" },
        distractions: { $sum: "$distractions" },
      },
    },
  ]);

  const byKey = new Map(grouped.map((g) => [g._id, g]));
  const rows = labels.map((label) => {
    const g = byKey.get(label);
    return {
      label,
      focusMinutes: g ? Math.round(g.focus / 60) : 0,
      breakMinutes: g ? Math.round(g.brk / 60) : 0,
      distractions: g ? g.distractions : 0,
    };
  });

  res.status(200).json({ success: true, data: { range, rows } });
});

// GET /api/stats/heatmap  (last 84 days = 12 weeks)
const getHeatmap = asyncHandler(async (req, res) => {
  const today = dayParam(req);
  const days = Array.from({ length: 84 }, (_, i) => shiftDay(today, i - 83));

  const grouped = await Session.aggregate([
    { $match: { user: req.user._id, day: { $gte: days[0] } } },
    { $group: { _id: "$day", focus: { $sum: "$focusSeconds" } } },
  ]);

  const byDay = new Map(grouped.map((g) => [g._id, g.focus]));
  const data = days.map((day) => ({
    day,
    minutes: Math.round((byDay.get(day) || 0) / 60),
  }));

  res.status(200).json({ success: true, data });
});

module.exports = { getSummary, getSeries, getHeatmap };
