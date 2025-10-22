const User = require('../Models/users');
const WatchHistory = require('../Models/watchHistory');
const { StatusCodes } = require('http-status-codes');

const getWatchHistory = async (req, res) => {
    const { userID } = req.params;

    try {
        const userExists = await User.exists({ _id: userID });
        if (!userExists) {
            return res
                .status(StatusCodes.NOT_FOUND)
                .json({ message: 'User not found' });
        }

        const history = await WatchHistory.find({ user: userID })
            .populate('movie', 'title genre releaseYear')
            .sort({ timeStamp: -1 });

        if (!history || history.length === 0) {
            return res
                .status(StatusCodes.NOT_FOUND)
                .json({ message: 'No watch history found for this user.' });
        }

        res.status(StatusCodes.OK).json({
            user: userID,
            totalWatched: history.length,
            history,
        });

    } catch (error) {
        console.error('Error fetching watch history:', error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: 'Server error while fetching watch history.',
            error: error.message,
        });
    }
};

module.exports = getWatchHistory;
