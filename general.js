const express = require('express');
let books = require("./booksdb.js");
let public_users = express.Router();

public_users.get('/', function (req, res) {
  return res.send(JSON.stringify({ books }, null, 4));
});

public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  return res.send(books[isbn]);
});

public_users.get('/author/:author', function (req, res) {
  const author = req.params.author;
  const filtered_books = Object.values(books).filter(b => b.author === author);
  return res.send(filtered_books);
});

public_users.get('/title/:title', function (req, res) {
  const title = req.params.title;
  const filtered_books = Object.values(books).filter(b => b.title === title);
  return res.send(filtered_books);
});

public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  return res.send(books[isbn].reviews);
});

module.exports.general = public_users;
