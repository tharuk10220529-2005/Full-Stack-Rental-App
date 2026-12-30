const mongoose = require('mongoose'); //import mongoose library for working with MongoDB
const Vehicle = require('./Vehicle'); //import vehicle modle folder

const DISCOUNT = 0.9;

const motorcycleSchema = new mongoose.Schema({}); // create a exact field for motorcycle

// dailyRate * days * DISCOUNT
motorcycleSchema.methods.calculateCost = function (days) {
    return this.dailyRate * days * DISCOUNT;
};
//Create the Motorcycle model (a discriminator that inherits from Vehicle) and export it
module.exports = Vehicle.discriminator('MOTORCYCLE', motorcycleSchema);
