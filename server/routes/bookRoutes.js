const express = require("express");
const { body } = require("express-validator");
const validate = require("../middleware/validateMiddleware");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const bookController = require("../controllers/bookController");

const router = express.Router();

const bookValidators = [
  body("title").trim().notEmpty(),
  body("author").trim().notEmpty(),
  body("ISBN").trim().notEmpty(),
  body("genre").trim().notEmpty(),
  body("publisher").trim().notEmpty(),
  body("year").isInt({ min: 1000, max: 9999 }),
  body("description").optional().isString(),
  body("totalCopies").isInt({ min: 0 }),
  body("availableCopies").isInt({ min: 0 }),
];

router.get("/", protect, bookController.getBooks);
router.get("/:id", protect, bookController.getBookById);
router.post(
  "/",
  protect,
  authorize("admin"),
  upload.single("coverImage"),
  bookValidators,
  validate,
  bookController.addBook
);
router.put(
  "/:id",
  protect,
  authorize("admin"),
  upload.single("coverImage"),
  validate,
  bookController.updateBook
);
router.delete("/:id", protect, authorize("admin"), bookController.deleteBook);

module.exports = router;
