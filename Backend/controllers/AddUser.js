const User = require('../Models/users');
const bcrypt = require('bcrypt');
const statusCode = require('http-status-codes');

const bcryptSalt = bcrypt.genSaltSync(10);

const addUser = async (req, res) => {
    const {
        name,
        email,
        password,
        subscriptionType
    } = req.body

    try {
        const hashedPassword = bcrypt.hashSync(password, bcryptSalt);
        const user = await User.create({
            name,
            password: hashedPassword,
            email,
            subscriptionType,
        });
        res.status(statusCode.CREATED).json({ message: 'User created successfully', user });
    } catch (error) {
        console.error(error);
        res.status(statusCode.INTERNAL_SERVER_ERROR).json({ error: error.message });
    }
}

module.exports = addUser;