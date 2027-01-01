const mongoose = require('mongoose');
const User = require('./User');

module.exports = User.discriminator('CUSTOMER', new mongoose.Schema({
    name: { type: String, trim: true, default: '' },
    phone: { type: String, trim: true, default: '' },
    licenseNumber: { type: String, trim: true, default: '' }
}));