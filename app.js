const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const filePath = path.join(__dirname, 'movies.json');

app.use(express.json());

const readMovies = () => JSON.parse(fs.readFileSync(filePath));

const writeMovies = (movies) => {
  fs.writeFileSync(filePath, JSON.stringify(movies, null, 2));
};

app.get('/movies', (req, res) => {
  const movies = readMovies();
  res.json(movies);
});

app.get('/movies/:id', (req, res) => {
  const movies = readMovies();
  const movie = movies.find(m => m.id === parseInt(req.params.id));
  movie ? res.json(movie) : res.status(404).json({ message: 'Movie not found' });
});

app.post('/movies', (req, res) => {
  const movies = readMovies();
  const newMovie = {
    id: movies.length ? movies[movies.length - 1].id + 1 : 1,
    ...req.body
  };
  movies.push(newMovie);
  writeMovies(movies);
  res.status(201).json(newMovie);
});

app.put('/movies/:id', (req, res) => {
  const movies = readMovies();
  const index = movies.findIndex(m => m.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Movie not found' });
  movies[index] = { id: movies[index].id, ...req.body };
  writeMovies(movies);
  res.json(movies[index]);
});

app.delete('/movies/:id', (req, res) => {
  let movies = readMovies();
  const index = movies.findIndex(m => m.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Movie not found' });
  const deleted = movies.splice(index, 1);
  writeMovies(movies);
  res.json(deleted[0]);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
