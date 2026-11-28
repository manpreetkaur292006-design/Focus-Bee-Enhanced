const mongoose = require("mongoose");

const quoteSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, "Quote text is required"],
      trim: true,
      maxlength: [240, "Quote can be at most 240 characters"],
    },
    author: { type: String, trim: true, default: "Unknown", maxlength: 60 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Quote", quoteSchema);
