// Allowed genres for validation
const allowedGenres = ['Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller', 'Western'];


const validateMovieInput = (req, res, next) => {
  const { title, director, genre, year, rating } = req.body;

 
  if (!title || !director || !genre || !year || rating === undefined) {
    return res.status(400).json({ 
      error: 'All fields are required: title, director, genre, year, rating' 
    });
  }

  
  if (
    typeof title !== 'string' ||
    typeof director !== 'string' ||
    typeof genre !== 'string'
  ) {
    return res.status(400).json({ 
      error: 'Title, director, and genre must be text values' 
    });
  }

  
  const trimmedTitle = title.trim();
  if (trimmedTitle.length < 2 || trimmedTitle.length > 100) {
    return res.status(400).json({ 
      error: 'Title must be between 2 and 100 characters' 
    });
  }

 
  const trimmedDirector = director.trim();
  if (trimmedDirector.length < 2 || trimmedDirector.length > 60) {
    return res.status(400).json({ 
      error: 'Director name must be between 2 and 60 characters' 
    });
  }

  
  const trimmedGenre = genre.trim();
  if (!allowedGenres.includes(trimmedGenre)) {
    return res.status(400).json({ 
      error: `Genre must be one of: ${allowedGenres.join(', ')}` 
    });
  }

  
  const yearNum = Number(year);
  if (isNaN(yearNum) || yearNum < 1900 || yearNum > 2026 || !Number.isInteger(yearNum)) {
    return res.status(400).json({ 
      error: 'Year must be a valid integer between 1900 and 2026' 
    });
  }

  
  const ratingNum = Number(rating);
  if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 10) {
    return res.status(400).json({ 
      error: 'Rating must be a number between 1 and 10 (e.g., 8.5)' 
    });
  }

  
  req.body = {
    title: trimmedTitle,
    director: trimmedDirector,
    genre: trimmedGenre,
    year: yearNum,
    rating: ratingNum
  };

  next();
};

module.exports = validateMovieInput;