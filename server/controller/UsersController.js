const RegisterUsers = require("../models/RegisterUsers");

const usercontroller = {

    adduser:async(req,res)=>{

      try{

  const {name,email,password} = req.body;
        const image = req.file.filename;
        
        await RegisterUsers.create({
            name:name,email:email,image:image,password:password,role:"client"
        })
        res.status(200).send({pop:password});

      }catch(e){
        console.log(e)
      }

        

    },
    loginuser:async(req,res)=>{

      try{

        const {email,password} = req.body;
        const registereduser = await RegisterUsers.findOne({email:email,password:password})

        if(registereduser){
          res.status(200).send({message:"Login Succesfully",registereduser })
        }

        
      }
      catch(e){
        console.log(e)
      }

    },
    alluser:async(req,res)=>{

     const users =  await RegisterUsers.find();

     res.status(200).send({message:"SUccesfull" , users})
    },
    oneuser:async(req,res)=>{
      const user = await RegisterUsers.findById(req.params.id)
      res.status(200).send({message:"geeted" , user})

    },
     updateuser:async(req,res)=>{
      const user = await RegisterUsers.findById(req.params.id)

      const {editname,editemail}=req.body;
      let editimage = user.image; 
    if (req.file) {
      editimage = req.file.filename;
    }

      await user.updateOne({name:editname,email:editemail,image:editimage});

      res.status(200).send({message:"updated succesfully" })

    },
    deleteuser:async(req,res)=>{
      await RegisterUsers.deleteOne({_id:req.params.id})

      
      res.status(200).send({message:"deleted" })

    }

}
module.exports=usercontroller;



