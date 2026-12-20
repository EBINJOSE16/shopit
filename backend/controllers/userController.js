const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")
const fs = require("fs")
const crypto = require("crypto");
const nodemailer = require("nodemailer");

exports.userRegistration = async (req, res) => {   //exports used to export the userRegister or any functions. it is a module.
    try {
        const { fullname, email, password } = req.body;
        if (!fullname || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "pls fill the all fields properly",
            })
        }


        const profilePhoto = req?.file.path ?? null
        
        const userData = {
            fullname,
            email,
            password,
            profilePhoto

        }
        const user = await User.create(userData);
        res.status(201).json({
            success: true,
            message: "User registration success",
            user
        });

    } catch (error) {

        if (req.file && req.file.path) {
            fs.promises.unlink(req.file.path)
                .catch((err) => console.log("file delete skipped:", err.message));
        }

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "pls enter email and password",
            });
        };

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "user not found",
            });

        };
        const ismatch = await bcrypt.compare(password, user.password)
        if (!ismatch) {
            return res.status(401).json({
                success: false,
                message: "invalid credential",
            });
        };

        const options = {
            userId: user._id,
            role: user.role
        };
        const token = jwt.sign(options, process.env.JWT_SECRET_KEY, { expiresIn: "30min" });

        // user.password = undefined;
        const userObject = user.toObject()
        delete userObject.password;
        res.status(200).cookie('token', token, {
            maxAge: 24 * 60 * 60 * 1000,
        }).json({
            success: true,
            message: "user logged in succesfully",
           user:userObject,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

exports.getAllusers = async (req, res) => {
    try {
        const Users = await User.find();
        if (!Users) {
            return res.status(404).json({
                success: false,
                message: "users not found",
            });
        }
        res.status(200).json({
            success: true,
            Users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

}
exports.updateUserStatus = async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "users not found",
            });
        }
        user.status = !user.status;
        const updatedUser = user.save();
        res.status(200).json({
            success: true,
            message: "users status updated",
            user: updatedUser
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
exports.userLogout = async (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({
            success: true,
            message: "User logged out successfully",
        });


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
exports.updateUserProfile = async(req,res)=>{
    console.log("dsds");
    
    try {
        const {userId}=req;
        console.log("req",req);
        
    const {fullname,email}=req.body;
    const profilePhoto = req?.file?.path ?? null
    if(!email || !fullname){

            if (profilePhoto) {
            fs.promises.unlink(profilePhoto)
                .catch((err) => console.log("file delete skipped:", err.message));
        }
            return res.status(400).json({
                success: false,
                message: "pls fill the all fields properly",
            })
    }
     
const user=await User.findById(userId)
if (!user) {
    return res.status(404).json({
                success: false,
                message: "user not found",
            });
}
     user.email=email;
     user.fullname=fullname;

     if (profilePhoto) {
        const oldprofilePhoto =profilePhoto;
     user.profilePhoto = profilePhoto;
            fs.promises.unlink(oldprofilePhoto)
                .catch((err) => console.log("file delete skipped:", err.message));
        
     }

     const updatedUser =await user.save();
     const updatedUserObject= updatedUser.toObject()
     delete updatedUserObject.password;

       res.status(200) .json({
            success: true,
            message: "user profile updated  succesfully",
           user:updatedUserObject,
        });
    } catch (error) {
          res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

exports.requestPasswordResetOTP = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Please enter email",
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const otp = crypto.randomInt(1000, 9999);

        const otpExpiry = new Date(Date.now() + 2 * 60 * 1000);

        user.passwordResetOTP = otp;
        user.passwordResetOTPExpiry = otpExpiry;

        await user.save();

        let configOptions = {
            host: "smtp.gmail.com",
            port: 465,
            auth: {
                user: process.env.SMTP_APP_USER,
                pass: process.env.SMTP_APP_PASSWORD,
            }
        };

      const mailTransporter = nodemailer.createTransport(configOptions);
      const emailOptions = {
    from: process.env.SMTP_APP_USER,
    to: email,
    subject: "Shoperkart password reset OTP",
    html: `<p>Your shoperkart password reset OTP ${otp} </p>
           <p>OTP valid only 2min </p>`
}

        await mailTransporter.sendMail(emailOptions);

       res.status(200) .json({
            success: true,
            message: "otp sent to your email",
        
        });
    } catch (error) {
           res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};