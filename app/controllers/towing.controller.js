const db = require("../models");

const Towing =db.towing;

exports.towing = (req, res) =>{
    const towing= new Towing({
        name:req.body.name,
        cityName:req.body.cityName,
        location:req.body.location,
        towingtype:req.body.towingtype,
        mobile:req.body.mobile
    });

    towing.save((err,user) =>{
        if(err){
            res.status(500).send({ message: err});
            return;
        }
        else{
            res.send({
                id: user._id,
                name: user.name,
                cityName: user.cityName,
                location: user.location,
                towingtype:user. towingtype,
                mobile: user.mobile
              });
            // res.send({data: "Details has been Inserted..."});
        }
    });
}
