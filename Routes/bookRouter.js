const express = require("express");
const {
  createBook, getBooks, getBookById, updateBook, deleteBook
} = require("../Controllers/bookController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();
router.get("/test", (req, res) => {
  res.status(200).json({
    message: "Book Router fonctionne !"
  });
});
router.get("/", getBooks);
router.get("/:id", getBookById);
router.post("/", authMiddleware, createBook);
router.put("/:id", authMiddleware, updateBook);
router.delete("/:id", authMiddleware, deleteBook);

module.exports = router;