const express = require("express");
const {
  getOverview,
  getUsers,
  setRole,
  deleteUser,
} = require("../controllers/adminController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.use(protect, authorize("admin"));
router.get("/overview", getOverview);
router.get("/users", getUsers);
router.put("/users/:id/role", setRole);
router.delete("/users/:id", deleteUser);

module.exports = router;
