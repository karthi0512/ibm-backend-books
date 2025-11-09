const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
let books = require("./booksdb.js");
let regd_users = express.Router();

let users = [];

const isValid = (username) => {
  return users.some(user => user.username === username);
}

regd_users.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).send("Missing credentials");
  if (isValid(username)) return res.status(400).send("User already exists");
  users.push({ username, password });
  return res.send("User registered successfully!");
});

regd_users.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(403).send("Invalid login");
  let accessToken = jwt.sign({ username }, 'access', { expiresIn: 60 * 60 });
  return res.send("Login successful!");
});

regd_users.put('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const { review } = req.body;
  const username = req.body.username;
  books[isbn].reviews[username] = review;
  return res.send("Review added/modified successfully!");
});

regd_users.delete('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const username = req.body.username;
  delete books[isbn].reviews[username];
  return res.send("Review deleted successfully!");
});

module.exports.authenticated = regd_users;
module.exports.users = users;
