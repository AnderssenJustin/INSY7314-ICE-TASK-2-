const express = require('express');
const router = express.Router();

const {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie
} = require('../controllers/movieController');

const validateMovieInput = require('../middleware/validateMovieInput');

// Routes
router.get('/', getAllMovies);
router.get('/:id', getMovieById);
router.post('/', validateMovieInput, createMovie);
                  

module.exports = router;