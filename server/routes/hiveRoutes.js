const express = require("express");
const { getLeaderboard } = require("../controllers/hiveController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/leaderboard", protect, getLeaderboard);

module.exports = router;
