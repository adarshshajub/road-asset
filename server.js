
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:1500"
};

app.use(cors(corsOptions));

const db = require("./app/models");
const Role = db.role;

const dbConfig= require("./app/config/db.config");

db.mongoose
    // .connect(`mongodb://localhost:27017/roadAssist`,{
    .connect(`mongodb://${dbConfig.HOST}:${dbConfig.PORT}/${dbConfig.DB}`, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log("Successfully connect to MongoDB.");
    // initial();
  })
  .catch(err => {
    console.error("Connection error", err);
    process.exit();
  });

// parse requests of content-type - application/json
app.use(bodyParser.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Angular testing db.." });
});

// routes
// require('./app/routes/auth.routes')(app);
// require('./app/routes/user.routes')(app);
require('./app/routes/roadSideEmergency.routes')(app);
require('./app/routes/vehicleBrand.routes')(app);
require('./app/routes/majorService.routes')(app);
require('./app/routes/feedback.routes')(app);
require('./app/routes/serviceProvider.routers')(app);

// set port, listen for requests
const PORT = process.env.PORT || 1010;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});