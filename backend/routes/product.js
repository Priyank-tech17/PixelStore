const router = require('express').Router();

const Product = require('../models/product');

const upload = require('../config/multer');

const {addproducts,getproducts,getproductbycategory} = require('../controller/products');



router.post('/addproduct' ,upload.single('image'), addproducts);
router.get('/getproducts',getproducts);
router.get('/products/:category',getproductbycategory);


module.exports = router

