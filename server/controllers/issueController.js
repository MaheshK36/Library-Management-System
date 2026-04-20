const Book = require("../models/Book");
const Fine = require("../models/Fine");
const Issue = require("../models/Issue");
const User = require("../models/User");
const { DUE_DAYS, FINE_PER_DAY } = require("../constants/fineConstants");

const calculateFine = (dueDate, returnDate = new Date()) => {
  const due = new Date(dueDate);
  const returned = new Date(returnDate);
  if (returned <= due) return 0;
  const diff = returned.getTime() - due.getTime();
  const overdueDays = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return overdueDays * FINE_PER_DAY;
};

const getIssues = async (req, res) => {
  const query = req.user.role === "admin" ? {} : { member: req.user._id };
  const issues = await Issue.find(query)
    .populate("book", "title author ISBN coverImage")
    .populate("member", "name email")
    .sort({ createdAt: -1 });
  return res.json(issues);
};

const issueBook = async (req, res) => {
  const { memberId, bookId } = req.body;
  const [member, book] = await Promise.all([
    User.findOne({ _id: memberId, role: "member", isActive: true }),
    Book.findById(bookId),
  ]);

  if (!member) return res.status(404).json({ message: "Active member not found" });
  if (!book) return res.status(404).json({ message: "Book not found" });
  if (book.availableCopies < 1) {
    return res.status(400).json({ message: "Book not available" });
  }

  const issueDate = new Date();
  const dueDate = new Date(issueDate);
  dueDate.setDate(dueDate.getDate() + DUE_DAYS);

  const issue = await Issue.create({
    member: member._id,
    book: book._id,
    issueDate,
    dueDate,
    status: "issued",
  });
  book.availableCopies -= 1;
  await book.save();

  return res.status(201).json(issue);
};

const returnBook = async (req, res) => {
  const issue = await Issue.findById(req.params.id).populate("book");
  if (!issue) return res.status(404).json({ message: "Issue not found" });
  if (issue.status === "returned") {
    return res.status(400).json({ message: "Book already returned" });
  }

  const returnDate = new Date();
  const fine = calculateFine(issue.dueDate, returnDate);
  issue.returnDate = returnDate;
  issue.fine = fine;
  issue.status = "returned";
  await issue.save();

  if (fine > 0) {
    const daysOverdue = Math.ceil(
      (returnDate.getTime() - new Date(issue.dueDate).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    // Store each penalty as a separate audit record for finance reporting.
    await Fine.create({
      memberId: issue.member,
      bookId: issue.book._id,
      issueId: issue._id,
      borrowDate: issue.issueDate,
      dueDate: issue.dueDate,
      returnDate,
      daysOverdue: Math.max(daysOverdue, 0),
      fineAmount: fine,
      status: "unpaid",
    });
  }

  const book = await Book.findById(issue.book._id);
  if (book) {
    book.availableCopies += 1;
    await book.save();
  }

  return res.json(issue);
};

const getOverdueIssues = async (_, res) => {
  const now = new Date();
  const overdue = await Issue.find({
    status: { $in: ["issued", "overdue"] },
    dueDate: { $lt: now },
  })
    .populate("book", "title author ISBN")
    .populate("member", "name email");

  const updated = await Promise.all(
    overdue.map(async (issue) => {
      issue.status = "overdue";
      issue.fine = calculateFine(issue.dueDate, now);
      await issue.save();
      return issue;
    })
  );

  return res.json(updated);
};

module.exports = {
  getIssues,
  issueBook,
  returnBook,
  getOverdueIssues,
  calculateFine,
};
