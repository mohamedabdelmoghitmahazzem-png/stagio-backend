const User = require('./User');
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    university: {
        type: String,
        required: true
    },
    wilaya: {
        type: String,
        required: true
    },
    digital_cv: {
        type: String, // You could also store a file path here
        default: ''
    }
});

const Student = User.discriminator('student', studentSchema);
module.exports = Student;
