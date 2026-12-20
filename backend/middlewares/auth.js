const jwt = require("jsonwebtoken")
exports.userAuthenticate = (req,res,next)=>{
    
try {
    const {token} =req.cookies;
    console.log("token------->",token);
    
    if(!token){
        
     return res.status(401).json({
      success: true,
      message: "token not found",
      user
    })
}
    const decode = jwt.verify(token,process.env.JWT_SECRET_KEY)
    console.log("decode-------->",decode);

    const{userId,userRole} = decode;
  
    req.userId = userId;
    req.userRole = userRole;
    next()
    
    
} catch (error) {
    
}
}
exports.userAuthorize = (...requiredRoles)=>{
    return (req,res,next)=>{
       
        
        
        if (!requiredRoles.includes(req.userRole)) {
            return res.status(403).json({

                success:false,
                message:"you dont have permission to access this path"
            })
        }
        next()
    }
}
exports.adminAcess = (...requiredRoles)=>{
    return (req,res,next)=>{
         
        if (!requiredRoles.includes(req.userRole)) {
            return res.status(403).json({

                success:false,
                message:"you dont have permission to access this path"
            })
        }
        next()
    }
}