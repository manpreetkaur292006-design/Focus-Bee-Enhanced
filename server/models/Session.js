const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    day: {
      type: String,
      required: [true, "day is required"],
      match: [/^\d{4}-\d{2}-\d{2}$/, "day must look like YYYY-MM-DD"],
    },
    focusSeconds: { type: Number, default: 0, min: 0, max: 14400 },
    breakSeconds: { type: Number, default: 0, min: 0, max: 7200 },
    distractions: { type: Number, default: 0, min: 0, max: 500 },
    completed: { type: Boolean, default: true },
    score: { type: Number, default: 100, min: 0, max: 100 },
  },
  { timestamps: true }
);

sessionSchema.index({ user: 1, day: -1 });

module.exports = mongoose.model("Session", sessionSchema);
