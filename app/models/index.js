const mongoose = require('mongoose');
mongoose.Promise = global.Promise;

const db = {};

db.mongoose = mongoose;

// db.user = require("./user.model");
// db.role = require("./role.model");
db.roadSideEmergency = require("./roadSideEmergency.model");
db.vehicleBrand = require("./vehicleBrand.model");
db.majorService = require("./majorService.model");
db.towing = require("./towing.model");
db.feedback = require("./feedback.model");
db.serviceProvider = require("./serviceProvider.model")


db.ROLES = ["user", "admin", "moderator"];

module.exports = db;