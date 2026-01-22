const mongoose = require("mongoose");

const VehicleBrand = mongoose.model(
  "VehicleBrand",
  new mongoose.Schema({
    id: String,       
    name: String,
    typeId: String
  })
);

module.exports = VehicleBrand;