const mongoose = require("mongoose");

const Connection = async()=> {
    try{
         console.log("Connected Succesfully")
       await  mongoose.connect("mongodb://localhost:27017/Login1")
       

    }
    catch(e){
        console.log(e)
    }
}

module.exports=Connection;