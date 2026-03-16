const mongoose = require('mongoose');

const offreSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    wilaya: {
        type: String,
        required: true
    },
    internshipType: {
        type: String,
        required: true,
        enum: ['on-site', 'remote', 'hypird']
    },
    isActive: {
        type: Boolean,
        default: true
    },
    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: true
    },
    skills: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Skill'
    }]
}, {
    timestamps: true
});

const Offre = mongoose.model('Offre', offreSchema);
module.exports = Offre;
