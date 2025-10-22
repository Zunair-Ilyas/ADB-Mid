const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: [1, "Name must be at least 1 characters long."],
        maxlength: [50, "Name cannot exceed 50 characters."],
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: [true, 'Email already exists'],
        match: [
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            'Please provide a valid email address',
        ],
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: 6,
    },
    subscriptionType: {
        type: String,
        enum: ['Free', 'Basic', 'Premium'],
        default: 'Free',
    },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

module.exports = User;