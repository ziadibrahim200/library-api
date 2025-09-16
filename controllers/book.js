const fs = require("fs");
const path = require("path");
const bookPath = path.join(__dirname, "../models/book.json");

const getAllBooks = (req, res) => {
    let books = JSON.parse(fs.readFileSync(bookPath, "utf-8"));
    res.status(200).json(books);
}

const getBookByID = (req, res) => {
    let id = parseInt(req.params.d);
    let books = JSON.parse(fs.readFileSync(bookPath, "utf-8"));
    let targetBook = books.filter(e => e["id"] === id);
    if (targetBook) {
        res.status(200).json(targetBook);
    } else {
        res.status(404).json({message: "Cart Not Found"});
    }
}

const addBook = (req, res) => {
    let book = req.body;
    let books = JSON.parse(fs.readFileSync(bookPath, "utf-8"));
    books.push(book);
    fs.writeFileSync(bookPath, JSON.stringify(books));
    res.status(201).json({message: "Cart Added"});
}

const updateBook = (req, res) => {
    let id = parseInt(req.params.d);
    let newData = req.body;
    let books = JSON.parse(fs.readFileSync(bookPath, "utf-8"));
    let targetBook = books.find(e => e.id === id);
    let updatedBook = {...targetBook, in_stock: newData.in_stock};
    let newBooks = books.map(e => e.id === id ? updatedBook : e);
    fs.writeFileSync(bookPath, JSON.stringify(newBooks));
    res.status(200).json({message: "Book Updated"});
}

const deleteBook = (req, res) => {
    let bookIDToDelete = parseInt(req.params.d);
    let books = JSON.parse(fs.readFileSync(bookPath, "utf-8"));
    let newBooks = [];
    books.forEach(e => {
        if (!(e["id"] === bookIDToDelete)) {
            newBooks.push(e);
        }
    });
    fs.writeFileSync(bookPath, JSON.stringify(newBooks));
    res.status(200).json({message: "Cart Deleted"});
}

module.exports = { getAllBooks, getBookByID, addBook, updateBook, deleteBook }