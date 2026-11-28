const express = require("express");
const {
  getSummary,
  getSeries,
  getHeatmap,
} = require("../controllers/statsController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.use(protect);
router.get("/summary", getSummary);
router.get("/series", getSeries);
router.get("/heatmap", getHeatmap);

module.exports = router;
