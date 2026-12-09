const User = require('../models/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt')
const crypto = require('crypto');
const sendEmail = require('../utils/sendEmail');


const createuser =async(req , res)=>{
try{
   const {email,password} = req.body;

   if(!email || !password){
     return res.status(400).json({message:"email and password are required"});
   }

const existinguser = await User.findOne({email});////go to User model and match this --email

if(existinguser){
    return res.status(400).json({message:"user already exists"});
}

const hashedpassword = await bcrypt.hash(password,10);


   const newuser = new User({email,
                             password:hashedpassword}
                            );

  await newuser.save()




const token=jwt.sign({email:newuser.email,id:newuser._id},process.env.SECRET_KEY,{expiresIn:'1h'});

 console.log('user created successfully')


   return res.status(201).json({
    message:"user created successfully"
    ,newuser
    ,token
});
  

   

}catch(err){
    console.log(err);
    return res.status(500).json({message:err.message});
}
}



const loginuser =async(req,res)=>{
try{
    const{email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({message:"email and password are required"});
    }

const existinguser = await User.findOne({email});

if(!existinguser){
    return res.status(400).json({message:"user does not exists"})

}

const ispasswordcorrect = await bcrypt.compare(password,existinguser.password);

if(!ispasswordcorrect){
    return res.status(400).json({message:"password is incorrect"});
}

const token=jwt.sign({email:existinguser.email,id:existinguser._id,role:existinguser.role},process.env.SECRET_KEY,{expiresIn:'1h'});



return res.status(201).json({message:"user logged in successfully",existinguser,token});

    

}catch(err){
    console.log(err);
    return res.status(500).json({message:err.message});
}

}


const forgetPassword = async(req,res) => {
  
    try{
    const {email} = req.body;

    const user = await User.findOne({email});

    if(!user){
        return res.status(400).json({message:"user not found"})
    };

    
    const resetToken = crypto.randomBytes(20).toString('hex');

    user.resetPasswordToken = resetToken;

    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

    await user.save();

    
      await sendEmail(
            user.email,
            "Reset Your PixelStore Password",
    `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e5e5e5; border-radius: 10px;">
        
        <h2 style="color: #2563eb; text-align: center;">
            🔒 Password Reset Request
        </h2>

        <p>Hi,</p>

        <p>
            We received a request to reset the password for your <strong>PixelStore</strong> account.
        </p>

        <p>
            Click the button below to create a new password:
        </p>

        <div style="text-align: center; margin: 30px 0;">
            <a href="http://localhost:5173/reset-password/${resetToken}"
               style="background-color: #2563eb; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: bold;">
                Reset Password
            </a>
        </div>

        <p>
            This password reset link will expire in <strong>15 minutes</strong>.
        </p>

        <p>
            If you didn't request a password reset, you can safely ignore this email. Your password will remain unchanged.
        </p>

        <hr style="margin: 25px 0;">

        <p style="font-size: 13px; color: #666;">
            If the button above doesn't work, copy and paste this link into your browser:
        </p>

        <p style="word-break: break-all; font-size: 13px; color: #2563eb;">
            http://localhost:5173/reset-password/${resetToken}
        </p>

        <hr>

        <p style="text-align: center; color: #888; font-size: 12px;">
            © 2026 PixelStore. All rights reserved.
        </p>

    </div>
    `
        );

     return res.status(200).json({
    success: true,
    message: "Password reset link sent successfully"
});

}catch(err){
    return res.status(500).json({message:err.message})

}
}




const resetPassword = async (req, res) => {
    try {

        const { token } = req.params;
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({
                message: "Password is required"
            });
        }

        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired token"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        user.password = hashedPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password reset successfully"
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};


module.exports= {createuser,loginuser,forgetPassword,resetPassword};