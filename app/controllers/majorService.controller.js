const db = require("../models");

const MajorService =db.majorService;


exports.majorService = (req, res) =>{
    const majorServices= new MajorService({
        name:req.body.name,
        type:req.body.type,
        brand:req.body.brand,
        vehicleModel:req.body.vehicleModel,
        cityName:req.body.cityName,
        location:req.body.location,
        issue:req.body.issue,
        fuel:req.body.fuel,
        mobile:req.body.mobile
    });

    majorServices.save((err,user) =>{
        if(err){
            res.status(500).send({ message: err});
            return;
        }
        else{
            res.send({
                id: user._id,
                name: user.name,
                type: user.type,
                brand: user.brand,
                vehicleModel: user.vehicleModel,
                cityName: user.cityName,
                location: user.location,
                issue:user.issue,
                fuel: user.fuel,
                mobile: user.mobile
              });
            // res.send({data: "Details has been Inserted..."});
        }
    });
}
