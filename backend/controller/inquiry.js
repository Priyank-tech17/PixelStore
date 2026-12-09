const Inquiry = require('../models/inquiry');


const addinquiry = async(req,res)=>{
    try{
const{fullname,email,subject,message}=req.body;

if(!fullname || !email || !subject || !message){
    return res.status(400).json({message:"all fields are required"});
}

const newinquiry =new Inquiry({fullname,email,subject,message});

await newinquiry.save();
return res.status(201).json({message:"inquiry sent successfully", newinquiry});

    }catch(err){
        console.log(err);
        return res.status(401).json({message:err.message})
    }
}



const getinquiry=async(req,res)=>{
    try{

        const inquiry = await Inquiry.find();
        return res.status(200).json({message:"inquiry fetched successfully",inquiry});




    }catch(err){
        console.log(err)
        return res.status(401).json({message:err.message})
    }
}

module.exports = {addinquiry,getinquiry};