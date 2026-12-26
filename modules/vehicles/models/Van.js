const mongoose = require('mongoose');//import mongoose library for working with MongoDB
const Vehicle = require('./Vehicle');//import vehicle modle folder

const SURCHARGE = 1.15;                      // private static final double SURCHARGE = 1.15;

const vanSchema = new mongoose.Schema({});// create a exact field for car

// dailyRate * days * SURCHARGE
vanSchema.methods.calculateCost = function (days) {
    return this.dailyRate * days * SURCHARGE;
};

//Create the Van model (a discriminator that inherits from Vehicle) and export it
module.exports = Vehicle.discriminator('VAN', vanSchema);
