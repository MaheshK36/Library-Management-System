const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const fineController = require("../controllers/fineController");

const router = express.Router();

router.get("/", protect, authorize("admin"), fineController.getAllFines);
router.get("/summary", protect, authorize("admin"), fineController.getFineSummary);
router.get("/:memberId", protect, fineController.getFinesByMember);
router.post("/pay/:fineId", protect, authorize("admin"), fineController.payFine);

module.exports = router;
