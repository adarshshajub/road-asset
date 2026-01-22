const db = require("../models");
const ServiceProvider = db.serviceProvider;

checkDuplicate = (req, res, next) => {

  // Username
  ServiceProvider.findOne({
    username: req.body.username
    }).exec((err, user) => {
      if (err) {
          res.status(500).send({ message: err });
          return;
        }

    if (user) {
      res.status(400).send({ message: "Failed! Username is already in use!" });
      return;
    }

    // Email
    ServiceProvider.findOne({
      email: req.body.email
    }).exec((err, user) => {
      if (err) {
        res.status(500).send({ message: err });
        return;
      }

      if (user) {
        res.status(400).send({ message: "Failed! Email is already in use!" });
        return;
      }

      //  next();

      // Mobile
     ServiceProvider.findOne({
      // contact: req.body.contact
      contact: req.body.contact
    }).exec((err, user) => {
      if (err) {
        res.status(500).send({ message: err });
        return;
      }
      
      if (user) {
        res.status(400).send({ message: "Failed! Mobile Number is already in use!" });
        return;
      }
       next();
    });
  });
  });
};

const verifySignUp = {
    checkDuplicate
  };
  
  module.exports = verifySignUp;