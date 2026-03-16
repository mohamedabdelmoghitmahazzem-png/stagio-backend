const User = require('./User');
const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    // Add specific administration fields here if needed later
});

const Administration = User.discriminator('administration', adminSchema);
module.exports = Administration;
