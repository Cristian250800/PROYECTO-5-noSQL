const express = require('express');
const Movie = require('../models/Movie'); 
const router = express.Router();


// POST - crear película
router.post('/', async (req, res) => {
  try {
    const newMovie = new Movie(req.body);
    const movieSaved = await newMovie.save();
    res.status(201).json(movieSaved);
  } catch (error) {
    res.status(500).json({ message: 'Error creating movie' });
  }
});



// PUT - actualizar película
router.put('/:id', async (req, res) => {
  try {
    const movieUpdated = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!movieUpdated) return res.status(404).json({ message: 'Movie not found' });
    res.status(200).json(movieUpdated);
  } catch (error) {
    res.status(500).json({ message: 'Error updating movie' });
  }
});


// DELETE - eliminar película
router.delete('/:id', async (req, res) => {
  try {
    const movieDeleted = await Movie.findByIdAndDelete(req.params.id);
    if (!movieDeleted) return res.status(404).json({ message: 'Movie not found' });
    res.status(200).json({ message: 'Movie deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting movie' });
  }
});


// GET - película por título
router.get('/title/:title', async (req, res) => {
  try {
    const movies = await Movie.find({ title: req.params.title });
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET - película por género
router.get('/genre/:genre', async (req, res) => {
  try {
    const movies = await Movie.find({ genre: req.params.genre });
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET - películas desde un año
router.get('/year/:year', async (req, res) => {
  try {
    const movies = await Movie.find({ year: { $gte: req.params.year } });
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET - película por ID
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.status(200).json(movie);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET - todas las películas
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find();
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
