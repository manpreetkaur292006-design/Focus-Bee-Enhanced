const express = require("express");
const {
  getRandomQuote,
  getQuotes,
  createQuote,
  deleteQuote,
} = require("../controllers/quoteController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// Everyone can read a random quote. Only admins manage the quote list.
router.get("/random", getRandomQuote);

router.use(protect, authorize("admin"));
router.route("/").get(getQuotes).post(createQuote);
router.delete("/:id", deleteQuote);

module.exports = router;
