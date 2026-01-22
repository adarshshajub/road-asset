
const controller = require("../controllers/towing.controller");

module.exports = function(app) {
    app.post(
        "/api/towing/",
        controller.towing
    );
}
