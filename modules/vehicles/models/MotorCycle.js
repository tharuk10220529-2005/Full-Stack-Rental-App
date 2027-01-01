const mongoose = require('mongoose');//import mongoose library for working with MongoDB
const Vehicle = require('./Vehicle');//import vehicle modle folder
const { sel, num, yesNo, specSchema } = require('./specUtils');//import specUtils.js file for working with vehicle specifications

const DISCOUNT = 0.9;
// Define the specifications for a motorcycle using the utility functions from specUtils.js
const SPECS = [
    sel('bikeType', 'Bike Type', ['Scooter', 'Standard', 'Sport', 'Off-road']),
    sel('fuelType', 'Fuel Type', ['Petrol', 'Electric']),
    sel('transmission', 'Transmission', ['Manual', 'Automatic']),
    num('engineCC', 'Engine (cc, electric = 0)', 0, 2000),
    yesNo('helmetIncluded', 'Helmet Included')
];

const motorcycleSchema = new mongoose.Schema(specSchema(SPECS));// create a exact field for motorcycle

// calculateCost: dailyRate * days * DISCOUNT
motorcycleSchema.methods.calculateCost = function (days) {
    return this.dailyRate * days * DISCOUNT;
};

//Create the Motorcycle model (a discriminator that inherits from Vehicle) and export it
const Motorcycle = Vehicle.discriminator('MOTORCYCLE', motorcycleSchema);// getType() → "MOTORCYCLE"
Motorcycle.SPECS = SPECS;// export the Motorcycle model for use in other parts of the application
module.exports = Motorcycle;
