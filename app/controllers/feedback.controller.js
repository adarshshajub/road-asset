const db = require("../models");

const Feedback =db.feedback;

exports.feedback = (req, res) =>{
    const feedback= new Feedback({
        name:req.body.name,
        email:req.body.email,
        message:req.body.message,
    });
    feedback.save((err,user) =>{
        if(err){
            res.status(500).send({ message: err});
            return;
        }
        else{
            res.send({
                id: user._id,
                name: user.name,
                email: user.email,
                message: user.message,
              });
            // res.send({data: "Details has been Inserted..."});
        }
    });
}
