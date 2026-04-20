const mongoose = require("mongoose");

const fineSchema = new mongoose.Schema(
  {
    memberId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    issueId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Issue",
      required: true,
    },
    borrowDate: { type: Date, required: true },
    dueDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    daysOverdue: { type: Number, required: true, min: 0 },
    fineAmount: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["paid", "unpaid"], default: "unpaid" },
    paidAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Fine", fineSchema);
