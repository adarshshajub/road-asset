const mongoose = require("mongoose");

const Towing = mongoose.model(
  "Towing",
  new mongoose.Schema({
    name: String,       
    cityName: String,
    location: String,
    towingtype: String,
    mobile: Number,
    
  })
);

module.exports = Towing;