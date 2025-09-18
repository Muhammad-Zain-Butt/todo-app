const express = require("express");
const PORT = 8000;

//initialize app
const app = express();

//ejs engine
app.set("view engine","ejs");

//listen server 
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
