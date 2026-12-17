const express = require('express');
const app = express();

app.use(express.json());

let movies = [
  { id: 1, title: 'Inception', genre: 'Sci-Fi' }
];

app.post('/movies', (req, res) => {
  const movie = {
    id: movies.length + 1,
    title: req.body.title,
    genre: req.body.genre
  };
  movies.push(movie);
  res.status(201).json(movie);
});

app.get('/movies', (req, res) => {
  res.json(movies);
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
