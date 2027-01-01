const mongoose = require('mongoose');//import mongoose library for working with MongoDB
const Vehicle = require('./Vehicle');//import vehicle modle folder
const { sel, num, yesNo, specSchema } = require('./specUtils');//import specUtils.js file for working with vehicle specifications

const SURCHARGE = 1.15;

// Define the specifications for a van using the utility functions from specUtils.js
const SPECS = [
    sel('vanType', 'Van Type', ['Passenger', 'Cargo']),
    sel('fuelType', 'Fuel Type', ['Petrol', 'Diesel', 'Hybrid', 'Electric']),
    sel('transmission', 'Transmission', ['Manual', 'Automatic']),
    num('seats', 'Seats', 2, 20),
    num('cargoCapacityKg', 'Cargo Capacity (kg)', 0, 3000),
    yesNo('airConditioning', 'Air Conditioning')
];

const vanSchema = new mongoose.Schema(specSchema(SPECS));// create a exact field for van

//calculateCost: dailyRate * days
vanSchema.methods.calculateCost = function (days) {
    return this.dailyRate * days * SURCHARGE;
};

//Create the Van model (a discriminator that inherits from Vehicle) and export it
const Van = Vehicle.discriminator('VAN', vanSchema);// getType() → "VAN"
Van.SPECS = SPECS;
module.exports = Van;
