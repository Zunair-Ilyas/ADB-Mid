const express = require('express');
const router = express.Router();
const addUser = require('./controllers/AddUser');
const userExists = require('./middleware/userExists');
const movieExists = require('./middleware/movieExists');
const addMovie = require('./controllers/addMovie')
const addReview = require('./controllers/addReview');
const addWatchHistory = require('./controllers/addWatchHistory');
const searchMovie = require('./controllers/searchQuery');
const watchHistory = require('./controllers/getWatchHistory');
const movieReviews = require('./controllers/getReviewsForMovie')

router.route('/').get((req, res) => {
    res.send('Ibrahim Nalle');
})

router.route('/addUser').post(userExists, addUser);
router.route('/addMovie').post(movieExists, addMovie);
router.route('/addReview').post(addReview);
router.route('/addWatchHistory').post(addWatchHistory);
router.route('/movies/search').get(searchMovie);
router.route('/user/:id/history').get(watchHistory);
router.route('/movies/:id/reviews').get(movieReviews);

module.exports = router;