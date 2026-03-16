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
        education: [{
            degree: { type: String, required: true },
            institution: { type: String, required: true },
            startDate: { type: Date },
            endDate: { type: Date },
            gpa: { type: String },
            description: { type: String }
        }],
        experience: [{
            title: { type: String, required: true },
            company: { type: String, required: true },
            startDate: { type: Date, required: true },
            endDate: { type: Date },
            description: { type: String, required: true }
        }],
        projects: [{
            name: { type: String, required: true },
            description: { type: String, required: true },
            skills: [{ type: String }],
            link: { type: String }
        }]
    },
    skills: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Skill'
    }],
    phone: {
        type: String
    },
    location: {
        type: String
    }
});

const Student = User.discriminator('student', studentSchema);
module.exports = Student;
