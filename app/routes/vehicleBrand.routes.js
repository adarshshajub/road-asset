
const controller = require("../controllers/vehicleBrand.controller");

module.exports = function(app) {
    app.get(
        "/api/vehicleBrand",
        controller.vehicleBrand
    );
   
}
