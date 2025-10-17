const express = require("express");
const userController = require("../controller/UsersController")
const path = require("path");
const multer = require("multer")

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'upload')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
  }
})

const upload = multer({ storage: storage })

const router = express.Router();

router.post("/",upload.single('pimage'), userController.adduser);
router.post("/login", userController.loginuser);
router.get("/alluser" , userController.alluser);
router.get("/oneuser/:id" , userController.oneuser);
router.get("/deleteuser/:id" , userController.deleteuser);
router.put("/updateuser/:id",upload.single('editimage'), userController.updateuser);

module.exports=router;

