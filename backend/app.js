const express = require("express");
const app = express();
const cookieParser = require("cookie-parser")
const cors = require("cors")

app.use(cors({origin:true,credentials:true}))
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser()) 
app.use("/uploads",express.static("uploads"))

const userRoute = require("./routes/userRoutes");
const productRoute = require("./routes/productRoutes");


app.use("/api/v1/user", userRoute);
app.use("/api/v1/product", productRoute);


function appLevelMiddleWare(req,res,next){
    console.log("inside app level middle ware");
    next()
}
app.use(appLevelMiddleWare)

//  function errorMiddleWare(err,req,res,next){
//     res.status(401)
//       success: false,
//       message: error.message,
//  }}
module.exports = app;