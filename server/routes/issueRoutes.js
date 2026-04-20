const express = require("express");
const { body } = require("express-validator");
const { protect, authorize } = require("../middleware/authMiddleware");
const validate = require("../middleware/validateMiddleware");
const issueController = require("../controllers/issueController");

const router = express.Router();

router.get("/", protect, issueController.getIssues);
router.post(
  "/",
  protect,
  authorize("admin"),
  [body("memberId").notEmpty(), body("bookId").notEmpty()],
  validate,
  issueController.issueBook
);
router.put("/:id/return", protect, authorize("admin"), issueController.returnBook);
router.get("/overdue", protect, authorize("admin"), issueController.getOverdueIssues);

module.exports = router;
