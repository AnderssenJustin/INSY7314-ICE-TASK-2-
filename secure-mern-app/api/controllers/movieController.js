// In-memory movie storage with 5 attributes including id
const movies = [
  {
    id: 'm1',
    title: 'Inception',
    director: 'Christopher Nolan',
    genre: 'Sci-Fi',
    year: 2010,
    rating: 8.8
  },
  {
    id: 'm2',
    title: 'The Dark Knight',
    director: 'Christopher Nolan',
    genre: 'Action',
    year: 2008,
    rating: 9.0
  }
];

// Get all movies
const getAllMovies = (req, res) => {
  // Return only essential fields (id, title, director, genre, year, rating)
  const safeMovies = movies.map(({ id, title, director, genre, year, rating }) => ({
    id,
    title,
    director,
    genre,
    year,
    rating
  }));

  res.status(200).json({ count: safeMovies.length, data: safeMovies });
};

// Get movie by ID
const getMovieById = (req, res) => {
  const { id } = req.params;

  // Validate ID format (alphanumeric with hyphens)
  if (!/^[a-zA-Z0-9-]+$/.test(id)) {
    return res.status(400).json({ error: 'Invalid movie ID format' });
  }

  const movie = movies.find((item) => item.id === id);

  if (!movie) {
    return res.status(404).json({ error: 'Movie not found' });
  }

  res.status(200).json({ data: movie });
};

// Create a new movie
const createMovie = (req, res) => {
  const { title, director, genre, year, rating } = req.body;

  const newMovie = {
    id: `m${movies.length + 1}`,
    title,
    director,
    genre,
    year: parseInt(year),
    rating: parseFloat(rating)
  };

  movies.push(newMovie);

  res.status(201).json({ 
    message: 'Movie created successfully', 
    data: newMovie 
  });
};

// Update a movie (optional - for extra functionality)
const updateMovie = (req, res) => {
  const { id } = req.params;
  const { title, director, genre, year, rating } = req.body;

  const movieIndex = movies.findIndex((item) => item.id === id);

  if (movieIndex === -1) {
    return res.status(404).json({ error: 'Movie not found' });
  }

  movies[movieIndex] = {
    ...movies[movieIndex],
    title: title || movies[movieIndex].title,
    director: director || movies[movieIndex].director,
    genre: genre || movies[movieIndex].genre,
    year: year ? parseInt(year) : movies[movieIndex].year,
    rating: rating ? parseFloat(rating) : movies[movieIndex].rating
  };

  res.status(200).json({
    message: 'Movie updated successfully',
    data: movies[movieIndex]
  });
};


const deleteMovie = (req, res) => {
  const { id } = req.params;

  const movieIndex = movies.findIndex((item) => item.id === id);

  if (movieIndex === -1) {
    return res.status(404).json({ error: 'Movie not found' });
  }

  const deletedMovie = movies.splice(movieIndex, 1)[0];

  res.status(200).json({
    message: 'Movie deleted successfully',
    data: deletedMovie
  });
};

module.exports = { 
  getAllMovies, 
  getMovieById, 
  createMovie,
  updateMovie,
  deleteMovie
};