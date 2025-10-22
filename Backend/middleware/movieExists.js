const express = require('express');
const Movie = require('../Models/movies');
const statusCodes = require('http-status-codes');

const movieExists = async (req, res, next) => {
    const { title } = req.body;
    try {
        const movie = await Movie.findOne({title});
        if (movie) {
            return res.status(statusCodes.CONFLICT).json({ error: 'Movie already exists',
            exists: true
            });
        }
        next();
    } catch (error) {
        console.error('Error checking movie existence:', error);
        res.status(statusCodes.INTERNAL_SERVER_ERROR).json({ error: 'Server error' });
    }
}

module.exports = movieExists;