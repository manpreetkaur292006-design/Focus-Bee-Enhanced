const mongoose = require("mongoose");
const Session = require("../models/Session");
const Task = require("../models/Task");

const toId = (id) => new mongoose.Types.ObjectId(String(id));

// "2026-11-28" shifted by n days (works on plain date strings, no timezone issues)
const shiftDay = (day, n) => {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

const todayUTC = () => new Date().toISOString().slice(0, 10);

// Consecutive days with focus, counting back from today (or yesterday).
const calcStreak = (days, today) => {
  const set = new Set(days);
  let cursor = set.has(today) ? today : shiftDay(today, -1);
  let streak = 0;
  while (set.has(cursor)) {
    streak += 1;
    cursor = shiftDay(cursor, -1);
  }
  return streak;
};

const getBadge = (focusMinutes) => {
  if (focusMinutes >= 1000) return "👑 Queen Bee";
  if (focusMinutes >= 300) return "🍯 Honey Maker";
  if (focusMinutes >= 60) return "🐝 Worker Bee";
  return "🌱 Larva";
};

// Everything the dashboard, achievements and hive need, in one place.
const getTotals = async (userId, today = todayUTC()) => {
  const uid = toId(userId);
  const hasFocus = { $gt: ["$focusSeconds", 0] };
  const isToday = { $eq: ["$day", today] };

  const [agg] = await Session.aggregate([
    { $match: { user: uid } },
    {
      $group: {
        _id: null,
        focusSeconds: { $sum: "$focusSeconds" },
        breakSeconds: { $sum: "$breakSeconds" },
        distractions: { $sum: "$distractions" },
        sessions: { $sum: { $cond: [hasFocus, 1, 0] } },
        brokenSessions: {
          $sum: {
            $cond: [{ $and: [hasFocus, { $eq: ["$completed", false] }] }, 1, 0],
          },
        },
        xp: {
          $sum: {
            $cond: [
              hasFocus,
              {
                $max: [
                  0,
                  {
                    $subtract: [
                      { $multiply: [{ $floor: { $divide: ["$focusSeconds", 60] } }, 2] },
                      { $multiply: ["$distractions", 5] },
                    ],
                  },
                ],
              },
              0,
            ],
          },
        },
        todayFocus: { $sum: { $cond: [isToday, "$focusSeconds", 0] } },
        todayBreak: { $sum: { $cond: [isToday, "$breakSeconds", 0] } },
        todayDistractions: { $sum: { $cond: [isToday, "$distractions", 0] } },
      },
    },
  ]);

  const days = await Session.distinct("day", {
    user: uid,
    focusSeconds: { $gt: 0 },
  });
  const [taskTotal, taskDone] = await Promise.all([
    Task.countDocuments({ user: uid }),
    Task.countDocuments({ user: uid, completed: true }),
  ]);

  const t = agg || {};
  const focusSeconds = t.focusSeconds || 0;
  const xp = t.xp || 0;
  const brokenSessions = t.brokenSessions || 0;
  const focusMinutes = Math.floor(focusSeconds / 60);

  return {
    focusSeconds,
    breakSeconds: t.breakSeconds || 0,
    distractions: t.distractions || 0,
    sessions: t.sessions || 0,
    brokenSessions,
    xp,
    level: Math.floor(xp / 100) + 1,
    levelProgress: xp % 100,
    // one bee for every 30 focused minutes, minus one for every broken session
    bees: Math.max(0, Math.floor(focusSeconds / 1800) - brokenSessions),
    beeProgress: ((focusSeconds % 1800) / 1800) * 100,
    badge: getBadge(focusMinutes),
    streak: calcStreak(days, today),
    tasks: {
      total: taskTotal,
      completed: taskDone,
      remaining: taskTotal - taskDone,
    },
    today: {
      focusSeconds: t.todayFocus || 0,
      breakSeconds: t.todayBreak || 0,
      distractions: t.todayDistractions || 0,
    },
  };
};

module.exports = { getTotals, shiftDay, todayUTC, calcStreak };
