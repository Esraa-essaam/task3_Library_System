require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json()); 

const Author = require("./models/Author");
const Book = require("./models/Book");

async function dbConnection() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/library_app");
    console.log("DB connected successfully");
  } catch (error) {
    console.error("DB connection error:", error.message);
  }
}

dbConnection();

const PORT = process.env.PORT || 3000;

//////////////////////
// POST Author
app.post("/api/authors", async (req, res) => {
  try {
    const author = await Author.create(req.body);
    res.json({
      success: true,
      msg: "Author created successfully",
      data: author,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

//////////////////////
// POST Book
app.post("/api/books", async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.json({
      success: true,
      msg: "Book created successfully",
      data: book,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});


// GET Books with Author details
app.get("/api/books", async (req, res) => {
  try {
    const books = await Book.find().populate("author"); // populate author info
    res.json({
      success: true,
      data: books,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});


app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});
