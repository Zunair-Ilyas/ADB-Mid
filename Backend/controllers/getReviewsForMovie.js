const express = require('express');
const statusCodes = require('http-status-codes');
const Review = require('../models/reviews');
const Movie  = require('../models/movies');

const getReviewsForMovie = async (req, res) => {
    try {
        const { movie } = req.params;

        const movieObj = await Movie.findById(movie);
        if (!movieObj) {
            return res.status(404).json({ message: 'Movie not found' });
        }

        const reviews = await Review.find({ movie: movie })
            .populate('user', 'name email')
            .populate('movie', 'title releaseYear')
            .sort({ createdAt: -1 });

        res.status(200).json({
            movie: {
                id: movieObj._id,
                title: movieObj.title
            },
            totalReviews: reviews.length,
            reviews
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = getReviewsForMovie;
