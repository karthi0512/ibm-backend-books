// axiosRequests.js
const axios = require('axios');

// Task 10: Get all books using async/await
async function getAllBooks() {
  try {
    const res = await axios.get("http://localhost:5000/");
    console.log("Task 10: Get all books (async/await)");
    console.log(res.data);
  } catch (err) {
    console.error(err.message);
  }
}

// Task 11: Search by ISBN using Promises
function getBookByISBN(isbn) {
  console.log("\nTask 11: Get book by ISBN (Promises)");
  axios.get(`http://localhost:5000/isbn/${isbn}`)
    .then(res => console.log(res.data))
    .catch(err => console.error(err.message));
}

// Task 12: Search by Author using async/await
async function getBooksByAuthor(author) {
  try {
    const res = await axios.get(`http://localhost:5000/author/${encodeURIComponent(author)}`);
    console.log("\nTask 12: Get books by author (async/await)");
    console.log(res.data);
  } catch (err) {
    console.error(err.message);
  }
}

// Task 13: Search by Title using Promises
function getBooksByTitle(title) {
  console.log("\nTask 13: Get books by title (Promises)");
  axios.get(`http://localhost:5000/title/${encodeURIComponent(title)}`)
    .then(res => console.log(res.data))
    .catch(err => console.error(err.message));
}

// Call the functions
getAllBooks();
getBookByISBN("1");
getBooksByAuthor("Chinua Achebe");
getBooksByTitle("Things Fall Apart");
