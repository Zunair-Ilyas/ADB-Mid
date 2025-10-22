const express = require('express');
const statusCodes = require('http-status-codes');
const WatchHistory = require('../Models/watchHistory');

const addWatchHistory = async (req, res) => {
    const {
        user,
        movie,
        timestamp,
        watchedDuration,
    } = req.body;

    try {
        const watchHistory = await WatchHistory.create({
            user,
            movie,
            timestamp,
            watchedDuration,
        })
        return res.status(statusCodes.StatusCodes.CREATED).json({
            message: 'Watch history added successfully',
            watchHistory,
        });
    } catch (error) {
        console.log(error);
        return res.status(statusCodes.StatusCodes.INTERNAL_SERVER_ERROR).json({
            error: error.message,
        });
    }
}

module.exports = addWatchHistory;