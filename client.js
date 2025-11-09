// client.js
const axios = require('axios');

// ---------- Task 10: Get all books (async/await) ----------
async function getAllBooks() {
  try {
    const response = await axios.get('http://localhost:5000/');
    console.log("Task 10: Get all books (async/await)");
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
}

// ---------- Task 11: Get book by ISBN (Promises) ----------
function getBookByISBN() {
  axios.get('http://localhost:5000/isbn/1')
    .then(response => {
      console.log("Task 11: Get book by ISBN (Promises)");
      console.log(response.data);
    })
    .catch(error => console.error(error.message));
}

// ---------- Task 12: Get books by Author (async/await) ----------
async function getBooksByAuthor() {
  try {
    const response = await axios.get('http://localhost:5000/author/Chinua Achebe');
    console.log("Task 12: Get books by author (async/await)");
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
}

// ---------- Task 13: Get books by Title (Promises) ----------
function getBooksByTitle() {
  axios.get('http://localhost:5000/title/Things Fall Apart')
    .then(response => {
      console.log("Task 13: Get books by title (Promises)");
      console.log(response.data);
    })
    .catch(error => console.error(error.message));
}

// Run all
getAllBooks();
setTimeout(getBookByISBN, 2000);
setTimeout(getBooksByAuthor, 4000);
setTimeout(getBooksByTitle, 6000);
