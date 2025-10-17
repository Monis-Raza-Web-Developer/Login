const mongoose = require("mongoose");

const RegisterUsers =  new mongoose.Schema({

    name:String,
    email:String,
    password:String,
    image:String,
    role:String
    
})
module.exports=mongoose.model('Users' , RegisterUsers);