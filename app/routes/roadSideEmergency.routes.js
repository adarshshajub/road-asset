
const controller = require("../controllers/roadSideEmergency.controller");

module.exports = function(app) {
    app.post(
        "/api/roadSideEmergency/",
        controller.roadEmergency
    );
    // app.get(
    //     "/api/roadSideEmergency/",
    //     controller.roadEmergency
    // );
}
