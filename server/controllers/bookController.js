const Book = require("../models/Book");

const getBooks = async (req, res) => {
  const { search = "", genre = "" } = req.query;
  const query = {};

  if (genre) query.genre = { $regex: genre, $options: "i" };
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { author: { $regex: search, $options: "i" } },
      { ISBN: { $regex: search, $options: "i" } },
      { genre: { $regex: search, $options: "i" } },
    ];
  }

  const books = await Book.find(query).sort({ createdAt: -1 });
  return res.json(books);
};

const getBookById = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  return res.json(book);
};

const addBook = async (req, res) => {
  const payload = req.body;
  const coverImage = req.file ? `/uploads/${req.file.filename}` : "";
  const created = await Book.create({ ...payload, coverImage });
  return res.status(201).json(created);
};

const updateBook = async (req, res) => {
  const payload = { ...req.body };
  if (req.file) payload.coverImage = `/uploads/${req.file.filename}`;
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  Object.assign(book, payload);
  if (book.availableCopies > book.totalCopies) {
    return res
      .status(400)
      .json({ message: "Available copies cannot exceed total copies" });
  }
  await book.save();
  return res.json(book);
};

const deleteBook = async (req, res) => {
  const deleted = await Book.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: "Book not found" });
  return res.json({ message: "Book deleted successfully" });
};

module.exports = {
  getBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,
};
