const Quote = require("../models/Quote");
const AppError = require("../utils/AppError");
const asyncHandler = require("../middleware/asyncHandler");

const FALLBACK = {
  text: "Small steps every day add up to big results.",
  author: "FocusBee",
};

// GET /api/quotes/random  (public)
const getRandomQuote = asyncHandler(async (req, res) => {
  const [quote] = await Quote.aggregate([{ $sample: { size: 1 } }]);
  res.status(200).json({ success: true, data: quote || FALLBACK });
});

// GET /api/quotes  (admin)
const getQuotes = asyncHandler(async (req, res) => {
  const quotes = await Quote.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: quotes.length, data: quotes });
});

// POST /api/quotes  (admin)
const createQuote = asyncHandler(async (req, res) => {
  const quote = await Quote.create({
    text: req.body.text,
    author: req.body.author || undefined,
  });
  res.status(201).json({ success: true, data: quote });
});

// DELETE /api/quotes/:id  (admin)
const deleteQuote = asyncHandler(async (req, res) => {
  const quote = await Quote.findByIdAndDelete(req.params.id);
  if (!quote) throw new AppError("Quote not found", 404);
  res.status(200).json({ success: true, message: "Quote deleted" });
});

module.exports = { getRandomQuote, getQuotes, createQuote, deleteQuote };
