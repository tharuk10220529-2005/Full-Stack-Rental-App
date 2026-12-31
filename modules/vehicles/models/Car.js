const mongoose = require('mongoose');//import mongoose library for working with MongoDB
const Vehicle = require('./Vehicle');//import vehicle modle folder
const { sel, num, yesNo, specSchema } = require('./specUtils');//import specUtils.js file for working with vehicle specifications

// Define the specifications for a car using the utility functions from specUtils.js
const SPECS = [
    sel('bodyType', 'Body Type', ['Hatchback', 'Sedan', 'SUV']),
    sel('fuelType', 'Fuel Type', ['Petrol', 'Diesel', 'Hybrid', 'Electric']),
    sel('transmission', 'Transmission', ['Manual', 'Automatic']),
    num('seats', 'Seats', 2, 9),
    num('luggageBags', 'Luggage (bags)', 0, 10),
    yesNo('airConditioning', 'Air Conditioning')
];

const carSchema = new mongoose.Schema(specSchema(SPECS));// create a exact field for car

// calculateCost: dailyRate * days
carSchema.methods.calculateCost = function (days) {
    return this.dailyRate * days;
};
//Create the Car model (a discriminator that inherits from Vehicle) and export it
const Car = Vehicle.discriminator('CAR', carSchema);   // getType() → "CAR"
Car.SPECS = SPECS;
module.exports = Car;
