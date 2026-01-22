const db = require("../models");

const VehicleBrand =db.vehicleBrand;


exports.vehicleBrand = (req, res) => {
    VehicleBrand.find()
    .then(brandDetails => {
        res.json(brandDetails);
    }).catch(err => {
        res.status(500).send({
            msg: err.message
        });
    });


};
