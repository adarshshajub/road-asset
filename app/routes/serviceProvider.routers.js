const { verifySignUp } = require("../middleware");
const controller = require("../controllers/serviceProvider.controller");

var router = require("express").Router();


module.exports = function(app) {
    app.use(function(req, res, next) {
        res.header(
          "Access-Control-Allow-Headers",
          "x-access-token, Origin, Content-Type, Accept"
        );
        next();
      });

    app.post(
        `/api/serviceProvider/signup`,
        verifySignUp.checkDuplicate,
        controller.signin
    );
    app.post(
        "/api/serviceProvider/login",
        controller.login
    );

    app.put(
      `/api/serviceProvider/:id`,
      verifySignUp.checkDuplicate,
      controller.update
    );
  // router.put("/:id", tutorials.update);
    
}
