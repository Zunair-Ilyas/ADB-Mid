const User = require('../Models/users');
const ConflictError = require('../error/error');

const userExists = async (req, res, next) => {
    try {
        const {email} = req.body;
        const user = await User.findOne({email});
        if (user) {
            throw new ConflictError('User already exists');
            next();
        }
    } catch (error) {
        if (error instanceof ConflictError) {
            res.status(error.statusCode).send({ error: error.message });
        } else {
            res.status(500).send({ error: 'Server error' });
        }
    }
}

module.exports = userExists;