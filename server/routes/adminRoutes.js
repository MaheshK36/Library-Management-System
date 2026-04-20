const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const {
  getAdminStats,
  getAdminAnalytics,
} = require("../controllers/adminController");

const router = express.Router();

router.get("/stats", protect, authorize("admin"), getAdminStats);
router.get("/analytics", protect, authorize("admin"), getAdminAnalytics);

module.exports = router;
