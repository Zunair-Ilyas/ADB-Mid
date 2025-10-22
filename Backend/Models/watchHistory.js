const mongoose = require('mongoose');

const watchHistorySchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    movie: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Movie',
        required: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
    watchedDuration: {
        type: Number,
        required: true,
        min: [0, 'Watched duration cannot be negative'],
    },
}, { timestamps: true });

const WatchHistory = mongoose.model('WatchHistory', watchHistorySchema);

module.exports = WatchHistory;