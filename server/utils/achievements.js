// Each achievement checks the user's totals (and optionally the session just saved).
const ACHIEVEMENTS = [
  {
    key: "first_focus",
    icon: "🎯",
    label: "First Focus",
    description: "Focus for 10 minutes in total",
    check: (t) => t.focusSeconds >= 600,
  },
  {
    key: "deep_work",
    icon: "🔥",
    label: "Deep Work",
    description: "Reach 1 hour of total focus",
    check: (t) => t.focusSeconds >= 3600,
  },
  {
    key: "zero_distraction",
    icon: "🧘",
    label: "Zero Distraction",
    description: "Finish a session without a single distraction",
    check: (t, s) =>
      !!s && s.completed && s.focusSeconds > 0 && s.distractions === 0,
  },
  {
    key: "bee_keeper",
    icon: "🐝",
    label: "Bee Keeper",
    description: "Earn 3 bees for your hive",
    check: (t) => t.bees >= 3,
  },
  {
    key: "streak_3",
    icon: "📅",
    label: "On a Roll",
    description: "Focus 3 days in a row",
    check: (t) => t.streak >= 3,
  },
  {
    key: "task_master",
    icon: "✅",
    label: "Task Master",
    description: "Complete 10 tasks",
    check: (t) => t.tasks.completed >= 10,
  },
];

module.exports = ACHIEVEMENTS;
