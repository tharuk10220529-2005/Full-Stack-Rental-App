const mongoose = require('mongoose'); //import mongoose library for working with MongoDB
const Vehicle = require('./Vehicle');//import vehicle modle folder

const carSchema = new mongoose.Schema({});   // create a exact field for car

// calculate cost
carSchema.methods.calculateCost = function (days) {
    return this.dailyRate * days;
};

//Create the Car model (a discriminator that inherits from Vehicle) and export it
module.exports = Vehicle.discriminator('CAR', carSchema);
