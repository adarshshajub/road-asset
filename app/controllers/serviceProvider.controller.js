const config = require("../config/auth.config");
const db = require("../models");
const ServiceProvider = db.serviceProvider;

var jwt = require("jsonwebtoken");
var bcrypt = require("bcryptjs");
  
exports.signin = (req, res) => {
  const serviceProvider = new ServiceProvider({
    username: req.body.username,
    name: req.body.name,
    email: req.body.email,
    city: req.body.city,
    password: req.body.password,
    contact: req.body.contact
  });
  serviceProvider.save((err, user) => {
    if (err) {
      res.status(500).send({ message: err });
      return;
    }
    else {
      res.send({
        // id:user_id,
        name: user.name,
        username: user.username,
        city: user.city,
        contact: user.contact,
        password: user.password,
        email: user.email,
        message: "User was registered successfully!"
      },);
      // res.send({data: "Details has been Inserted..."});
    }
  });
};
exports.login = (req, res) => {
  ServiceProvider.findOne({
    username: req.body.username
  }).exec((err, user) => {
    if (err) {
      res.status(500).send({ message: err });
      return;
    }

    if (!user) {
      return res.status(404).send({ message: "User Not found." });
    }

    if (user.password != req.body.password) {
      return res.status(401).send({
        accessToken: null,
        message: "Invalid Password!"
      });
    }


var token = jwt.sign({ id: user.id }, config.secret, {
  expiresIn: 120 // 120 seconds (It will expair)
      });

      var authorities = [];

    res.status(200).send({
      id: user._id,
      username: user.username,
      email: user.email,
      name: user.name,
      city: user.city,
      contact: user.contact,
      accessToken: token
    });
  });
};

exports.update = (req, res) => {
  ServiceProvider.findByIdAndUpdate({
    id: req.body.id
  }).exec((err, user) => {
    if (err) {
      res.status(500).send({ message: err });
      return;
    }

    if (!user) {
      return res.status(404).send({ message: "User Not found." });
    }

var token = jwt.sign({ id: user.id }, config.secret, {
  expiresIn: 120 // 120 seconds (It will expair)
      });

      var authorities = [];

    res.status(200).send({
      id: user._id,
      username: user.username,
      email: user.email,
      name: user.name,
      city: user.city,
      contact: user.contact,
      accessToken: token
    });
  });
};

