const Fine = require("../models/Fine");
const Issue = require("../models/Issue");

const finePopulate = [
  { path: "memberId", select: "name email" },
  { path: "bookId", select: "title author ISBN genre" },
  { path: "issueId", select: "issueDate dueDate returnDate status fine" },
];

const getAllFines = async (_, res) => {
  const fines = await Fine.find()
    .populate(finePopulate)
    .sort({ createdAt: -1 });
  return res.json(fines);
};

const getFinesByMember = async (req, res) => {
  if (req.user.role === "member" && req.user._id.toString() !== req.params.memberId) {
    return res.status(403).json({ message: "Forbidden" });
  }
  const fines = await Fine.find({ memberId: req.params.memberId })
    .populate(finePopulate)
    .sort({ createdAt: -1 });
  return res.json(fines);
};

const payFine = async (req, res) => {
  const fine = await Fine.findById(req.params.fineId);
  if (!fine) {
    return res.status(404).json({ message: "Fine not found" });
  }
  if (fine.status === "paid") {
    return res.status(400).json({ message: "Fine already marked as paid" });
  }

  fine.status = "paid";
  fine.paidAt = new Date();
  await fine.save();

  const issue = await Issue.findById(fine.issueId);
  if (issue) {
    issue.fine = fine.fineAmount;
    await issue.save();
  }

  const updated = await Fine.findById(fine._id).populate(finePopulate);
  return res.json(updated);
};

const getFineSummary = async (_, res) => {
  const [summary] = await Fine.aggregate([
    {
      $group: {
        _id: null,
        totalCollected: {
          $sum: {
            $cond: [{ $eq: ["$status", "paid"] }, "$fineAmount", 0],
          },
        },
        totalPending: {
          $sum: {
            $cond: [{ $eq: ["$status", "unpaid"] }, "$fineAmount", 0],
          },
        },
        fineCount: { $sum: 1 },
        pendingCount: {
          $sum: {
            $cond: [{ $eq: ["$status", "unpaid"] }, 1, 0],
          },
        },
      },
    },
  ]);

  const overdueBooksCount = await Issue.countDocuments({
    status: { $in: ["issued", "overdue"] },
    dueDate: { $lt: new Date() },
  });

  return res.json({
    totalCollected: summary?.totalCollected || 0,
    totalPending: summary?.totalPending || 0,
    fineCount: summary?.fineCount || 0,
    pendingCount: summary?.pendingCount || 0,
    overdueBooksCount,
  });
};

module.exports = {
  getAllFines,
  getFinesByMember,
  payFine,
  getFineSummary,
};
