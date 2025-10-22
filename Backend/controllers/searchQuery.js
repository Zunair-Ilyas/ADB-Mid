const Movie = require('../Models/movies');
const { StatusCodes } = require('http-status-codes');

const searchMovies = async (req, res) => {
    try {
        const { query, genre, year } = req.query; // e.g., /search?query=odyssey&genre=Sci-Fi&year=2021

        // Build a dynamic search filter
        const searchFilter = {};

        // Keyword search in title (case-insensitive)
        if (query) {
            searchFilter.title = { $regex: query, $options: 'i' };
        }

        // Filter by genre name (nested schema field)
        if (genre) {
            searchFilter['genre.name'] = { $regex: genre, $options: 'i' };
        }

        // Filter by release year
        if (year) {
            const start = new Date(`${year}-01-01`);
            const end = new Date(`${parseInt(year) + 1}-01-01`);
            searchFilter.releaseYear = { $gte: start, $lt: end };
        }

        // Fetch matching movies
        const movies = await Movie.find(searchFilter)
            .populate('genre', 'name')
            .populate('cast', 'name role')
            .sort({ rating: -1 }); // highest-rated first

        if (movies.length === 0) {
            return res.status(StatusCodes.NOT_FOUND).json({
                message: 'No movies found matching your search.',
            });
        }

        res.status(StatusCodes.OK).json({
            totalResults: movies.length,
            movies,
        });
    } catch (error) {
        console.error('Error searching movies:', error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: 'Server error while searching movies.',
            error: error.message,
        });
    }
};

module.exports = searchMovies;
