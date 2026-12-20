const express = require("express");
const {userLogin,updateUserStatus, getAllusers, userRegistration, userLogout, updateUserProfile} = require("../controllers/userController");
const { adminAcess, userAuthenticate } = require("../middlewares/auth");
const upload = require("../middlewares/fileupload");


const  router=express.Router();

//  function routerLevelMidddleWare(req,res,next){
//     console.log("inside router level middle ware");
//     next()
//  }

router.route('/register').post(upload.single("profilePhoto"),userRegistration);
 router.route('/login').post(userLogin);
 router.route('/alluser').get(userAuthenticate,adminAcess("admin"),getAllusers);
router.route('/user-status/:userId').patch(userAuthenticate,adminAcess("admin"),updateUserStatus);
router.route('/logout').post(userLogout);
router.route('/profile').patch(userAuthenticate,upload.single("profilePhoto"),updateUserProfile);
router.route('/request').patch(userAuthenticate,upload.single("profilePhoto"),updateUserProfile);

module.exports = router;