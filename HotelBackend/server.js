
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({path: './config.env'});
const app = require('./index');



//console.log(app.get("env"));


const DB = process.env.DATABASE_URL.replace('<PASSWORD>', process.env.PASSWORD);




mongoose
  .connect(DB)
  .then((conn) => {
    console.log("DB connection successful");
    console.log("Connected DB Name:", conn.connection.name);
  })
  .catch(err => console.log("DB connection error:", err));


const port = process.env.PORT || 3000;

app.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}`);
})