 const router = require('express').Router();


 
 const {createuser,loginuser,forgetPassword,resetPassword} = require('../controller/user');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');
 



 router.get('/admin', authMiddleware, authorizeRoles('admin'),
(Req,res)=>{res.json({message:"welcome admin"})});




router.post('/register' , createuser); 

router.post('/login', loginuser);

router.post('/forgot-password', forgetPassword);

router.post("/reset-password/:token", resetPassword);

module.exports  = router