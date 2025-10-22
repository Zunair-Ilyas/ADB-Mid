const express = require('express');
const statusCodes = require('http-status-codes');
const Movie = require('../Models/movies');
const statusCode = require("http-status-codes");

const addMovie = async (req, res) => {
    const {
        title,
        releaseYear,
        genre,
        cast,
        director,
        rating,
    } = req.body
    
    try {
        const movie = await Movie.create({
            title,
            releaseYear,
            genre,
            cast,
            director,
            rating,
        });
        res.status(statusCode.CREATED).json({ message: 'Movie added successfully', movie });
    } catch (error) {
        console.error(error);
        res.status(statusCode.INTERNAL_SERVER_ERROR).json({ error: error.message });
    }
}

module.exports = addMovie;