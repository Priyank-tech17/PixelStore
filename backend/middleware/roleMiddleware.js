const authorizeRoles = (...Roles)=>{

    return (req,res,next)=>{
         if(!Roles.includes(req.user.role)){
            return res.status(403).json({message:"you are not authorized"})
         }
         next();``
    }
}

module.exports = authorizeRoles;