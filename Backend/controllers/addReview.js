const express = require('express');
const statusCodes = require('http-status-codes');
const Review = require('../Models/reviews');

const addReview = async (req, res) => {
    const {
        user,
        movie,
        rating,
        textReview
    } = req.body;

    try {
        const review = await Review.create({
            user,
            movie,
            rating,
            textReview
        });
        res.status(statusCodes.CREATED).json({ message: 'Review added successfully', review})
    } catch (error) {
        console.log(error);
        res.status(statusCodes.INTERNAL_SERVER_ERROR).json({ error: error.message });
    }
}

module.exports = addReview;