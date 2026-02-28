const express = require('express');
const app = express();
const books = require('./books');

app.get('/api', (req, res) => {
    res.send('Welcome to the Book API');
});
app.get('/api/books',(req, res) => {
res.json(books)
});






const port = 5000;

app.listen(port, () => {
    console.log(`Server running on  http://localhost:${port}`);
});

