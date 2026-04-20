const express = require("express");
const { body } = require("express-validator");
const { protect, authorize } = require("../middleware/authMiddleware");
const validate = require("../middleware/validateMiddleware");
const memberController = require("../controllers/memberController");

const router = express.Router();

router.get("/", protect, authorize("admin"), memberController.getMembers);
router.get("/:id", protect, authorize("admin"), memberController.getMemberById);
router.put(
  "/:id/status",
  protect,
  authorize("admin"),
  [body("isActive").isBoolean()],
  validate,
  memberController.updateMemberStatus
);
router.put(
  "/me/profile",
  protect,
  [
    body("name").optional().trim().notEmpty(),
    body("password").optional().isLength({ min: 6 }),
  ],
  validate,
  memberController.updateOwnProfile
);

module.exports = router;
