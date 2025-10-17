const express = require('express');
const cors = require('cors');
const path =require('path');
const app = express();
const userRoute = require('./routes/UsersRoute');
const Connection = require("./config/db_connection");




Connection()

app.use(cors());
app.use(express.json());
app.use("/upload" , express.static(path.join(__dirname , "upload")));
app.use("/user",userRoute);

app.listen(3000,()=>{
    console.log("Server Started");
})