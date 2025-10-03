const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const connectMongodb = require("./init/mongodb")
const todoRoute = require("./routes/todo")
const dotenv = require("dotenv")


//environment variable
dotenv.config();

//initialize app
const app = express();

//ejs engine
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({extended: true}));
app.use("/", todoRoute);

// const connectionUrl = "mongodb://localhost:27017/todo";
// mongoose.connect(connectionUrl)
// .then(() => console.log("Database connection successful"))
// .catch((error) => console.log(error.message));

//mongodb connection
connectMongodb();

module.exports = app;

