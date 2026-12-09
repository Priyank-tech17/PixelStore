const Product = require('../models/product');


const addproducts = async(req,res)=>{
  try{

  const {name,description,price,category,brand,stock}=req.body;
  
  const image=req.file.filename;

  const newproduct = new Product({name,description,price,category,brand,stock,image});
  await newproduct.save();

  return res.status(201).json({message:"product added successfully",newproduct});

  }catch(err){
    console.log(err)
    return res.status(400).json({message:err.message});
  }


}



const getproducts = async(req,res)=>{
    try{
const products = await Product.find();
return res.status(200).json({message:"products fetched successfully",products});

    }catch(err){
        console.log(err)
        return res.status(400).json({message:err.message});
    }
}



const getproductbycategory = async(req,res)=>{
  try{
   

    const {category} = req.params

    const products = await Product.find({ category })

    return res.status(200).json({message:"product fetched successfully", products})
 


  }catch(err){
    console.log(err)
    return res.status(400).json({message:err.message});
  }

}


module.exports = {addproducts,getproducts,getproductbycategory}