const mongoose = require('mongoose');
const User = require('./User');

module.exports = User.discriminator('ADMIN', new mongoose.Schema({
    name: { type: String, trim: true, default: '' }
}));