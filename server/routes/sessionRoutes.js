const express = require("express");
const {
  createSession,
  getSessions,
  clearSessions,
} = require("../controllers/sessionController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.use(protect);
router.route("/").get(getSessions).post(createSession).delete(clearSessions);

module.exports = router;
