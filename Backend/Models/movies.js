const mongoose = require('mongoose');

const genreSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        enum: [
            "Action",
            "Adventure",
            "Animation",
            "Biography",
            "Comedy",
            "Crime",
            "Documentary",
            "Drama",
            "Family",
            "Fantasy",
            "Historical",
            "Horror",
            "Musical",
            "Mystery",
            "Romance",
            "Sci-Fi",
            "Sports",
            "Thriller",
            "War",
            "Western",
        ],
    },
    description: {
        type: String,
        maxlength: [200, "Genre description cannot exceed 200 characters."],
    },
});

const castSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    role: {
        type: String,
        trim: true,
        maxlength: [100, "Role cannot exceed 100 characters."],
    },
});

const moviesSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: [1, "Title must be at least 1 character long."],
        maxlength: [100, "Title cannot exceed 100 characters."]
    },
    releaseYear: {
        type: Date,
        required: true,
    },
    genre: {
        type: [genreSchema],
        required: true,
    },
    cast: {
        type: [castSchema],
        required: true,
    },
    director: {
        type: String,
        required: true,
        trim: true,
    },
    rating: {
        type: Number,
        min: [1, "Rating cannot be less than 1."],
        max: [10, "Rating cannot be more than 10."],
        default: 0,
    },
}, {timestamps: true});

const Movie = mongoose.model('Movie', moviesSchema);

module.exports = Movie;