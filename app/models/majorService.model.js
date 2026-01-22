const mongoose = require("mongoose");

const MajorService = mongoose.model(
  "MajorService",
  new mongoose.Schema({
    name: String,       
    type: String,
    brand: String,
    vehicleModel: String, 
    cityName: String,
    location: String,
    issue: String,
    fuel:String,
    mobile: Number,
    
  })
);

module.exports = MajorService;