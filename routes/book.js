const { getAllBooks, getBookByID, addBook, deleteBook, updateBook } = require("../controllers/book");
const express = require("express");
const router = express.Router();

router.get("/get", getAllBooks)
router.get("/get/:d", getBookByID)
router.post("/add", addBook)
router.put("/update/:d", updateBook)
router.delete("/delete/:d", deleteBook)

module.exports = router;