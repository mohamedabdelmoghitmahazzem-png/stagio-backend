const mongoose = require('mongoose');

// Base User Schema
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true,
        enum: ['student', 'company', 'administration']
    },
    fullname: {
        type: String,
        required: true
    }
}, {
    timestamps: true,
    discriminatorKey: 'role' // This is the key that differentiates the models
});

const User = mongoose.model('User', userSchema);
module.exports = User;
