
const controller = require("../controllers/feedback.controller");

module.exports = function(app) {
    app.post(
        "/api/feedback/",
        controller.feedback
    );
}
