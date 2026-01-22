const mongoose = require("mongoose");

const ServiceProvider = mongoose.model(
  "ServiceProvider",
  new mongoose.Schema({
    username: String,
    name: String,
    email: String,
    city:String,
    password: String,
    contact: Number,
  })
);

module.exports = ServiceProvider;