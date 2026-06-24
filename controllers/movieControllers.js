const movies = require('../models/movieModels');

function getAllMovies(req, res) {
  res.json(movies);
}

module.exports = { getAllMovies };