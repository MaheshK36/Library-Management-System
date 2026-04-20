const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const connectDB = require("./utils/connectDB");
const User = require("./models/User");
const Book = require("./models/Book");
const Issue = require("./models/Issue");
const Fine = require("./models/Fine");

dotenv.config();

const books = [
  { title: "The Alchemist", author: "Paulo Coelho", ISBN: "9780061122415", genre: "Fiction", publisher: "HarperOne", year: 1988, description: "A journey of self-discovery.", totalCopies: 8, availableCopies: 8 },
  { title: "Atomic Habits", author: "James Clear", ISBN: "9780735211292", genre: "Self-help", publisher: "Avery", year: 2018, description: "Build better habits every day.", totalCopies: 10, availableCopies: 10 },
  { title: "Clean Code", author: "Robert C. Martin", ISBN: "9780132350884", genre: "Programming", publisher: "Prentice Hall", year: 2008, description: "Guide to writing clean software.", totalCopies: 6, availableCopies: 6 },
  { title: "Sapiens", author: "Yuval Noah Harari", ISBN: "9780062316110", genre: "History", publisher: "Harper", year: 2015, description: "Brief history of humankind.", totalCopies: 7, availableCopies: 7 },
  { title: "The Pragmatic Programmer", author: "Andrew Hunt", ISBN: "9780135957059", genre: "Programming", publisher: "Addison-Wesley", year: 2019, description: "Classic developer handbook.", totalCopies: 5, availableCopies: 5 },
  { title: "Deep Work", author: "Cal Newport", ISBN: "9781455586691", genre: "Productivity", publisher: "Grand Central", year: 2016, description: "Rules for focused success.", totalCopies: 8, availableCopies: 8 },
  { title: "The Psychology of Money", author: "Morgan Housel", ISBN: "9780857197689", genre: "Finance", publisher: "Harriman House", year: 2020, description: "Timeless wealth lessons.", totalCopies: 9, availableCopies: 9 },
  { title: "1984", author: "George Orwell", ISBN: "9780451524935", genre: "Dystopian", publisher: "Signet Classic", year: 1949, description: "Classic dystopian novel.", totalCopies: 12, availableCopies: 12 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", ISBN: "9780061120084", genre: "Classic", publisher: "Harper Perennial", year: 1960, description: "Story of justice and empathy.", totalCopies: 10, availableCopies: 10 },
  { title: "The Lean Startup", author: "Eric Ries", ISBN: "9780307887894", genre: "Business", publisher: "Crown Currency", year: 2011, description: "Startup methodology and experimentation.", totalCopies: 7, availableCopies: 7 },
];

const seed = async () => {
  await connectDB();
  await Promise.all([
    User.deleteMany({}),
    Book.deleteMany({}),
    Issue.deleteMany({}),
    Fine.deleteMany({}),
  ]);

  const adminPassword = await bcrypt.hash("Admin@123", 10);
  const memberPassword = await bcrypt.hash("Member@123", 10);

  await User.insertMany([
    {
      name: "Library Admin",
      email: "admin@library.com",
      password: adminPassword,
      role: "admin",
      isActive: true,
    },
    {
      name: "Library Member",
      email: "member@library.com",
      password: memberPassword,
      role: "member",
      isActive: true,
    },
  ]);

  await Book.insertMany(books);
  // eslint-disable-next-line no-console
  console.log("Seed completed successfully");
  process.exit(0);
};

seed().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error);
  process.exit(1);
});
