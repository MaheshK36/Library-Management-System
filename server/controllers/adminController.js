const Book = require("../models/Book");
const Fine = require("../models/Fine");
const Issue = require("../models/Issue");
const User = require("../models/User");

const getAdminStats = async (_, res) => {
  const now = new Date();
  const [totalBooks, issuedBooks, overdueBooks, totalMembers, recentIssues, fineAgg] =
    await Promise.all([
      Book.countDocuments(),
      Issue.countDocuments({ status: "issued" }),
      Issue.countDocuments({ dueDate: { $lt: now }, status: { $ne: "returned" } }),
      User.countDocuments({ role: "member" }),
      Issue.find()
        .populate("book", "title")
        .populate("member", "name")
        .sort({ createdAt: -1 })
        .limit(6),
      Fine.aggregate([
        {
          $group: {
            _id: null,
            totalFinesCollected: {
              $sum: {
                $cond: [{ $eq: ["$status", "paid"] }, "$fineAmount", 0],
              },
            },
          },
        },
      ]),
    ]);

  return res.json({
    totalBooks,
    issuedBooks,
    overdueBooks,
    totalMembers,
    totalFinesCollected: fineAgg?.[0]?.totalFinesCollected || 0,
    recentIssues,
  });
};

const getAdminAnalytics = async (_, res) => {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const [borrowedPerMonth, memberGrowth, categoryDistribution, recentActivity] =
    await Promise.all([
      Issue.aggregate([
        { $match: { issueDate: { $gte: start } } },
        {
          $group: {
            _id: {
              year: { $year: "$issueDate" },
              month: { $month: "$issueDate" },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
      ]),
      User.aggregate([
        {
          $match: {
            role: "member",
            createdAt: { $gte: start },
          },
        },
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
      ]),
      Book.aggregate([
        {
          $group: {
            _id: "$genre",
            value: { $sum: 1 },
          },
        },
        { $project: { _id: 0, name: "$_id", value: 1 } },
        { $sort: { value: -1 } },
      ]),
      Issue.find()
        .populate("book", "title")
        .populate("member", "name")
        .sort({ updatedAt: -1 })
        .limit(5),
    ]);

  return res.json({
    borrowedPerMonth,
    memberGrowth,
    categoryDistribution,
    recentActivity,
  });
};

module.exports = { getAdminStats, getAdminAnalytics };
