import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { FaCartShopping } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

import { FaHeart } from "react-icons/fa";

const Products = ({ cart, setcart ,wishlist , setwishlist}) => {


//for navigation by pressing a button and goes to cart page
const navigate = useNavigate();


  const [products, setproducts] = useState([]);
  const [category, setCategory] = useState("TV");




  // create a new array for cart to store product
  //here item.id is a temporary item created by cart.filter
 
  const addtocart = (product) => {
    const exists = cart.filter((item) => item._id === product._id);

    //if the exists.length (exists not found then run)
    if(exists.length ===0) {
     setcart([...cart, product]);
  }};                                                                                                                                                                                      




  // const addtocart = (product) => {
  //   setcart([...cart, product]);
  // };



//create a new array for wishlist
//here it gives a answer in boolean YES or NO if satify then yes otherwise no
    const addtowishlist = (product) => {
const exists = cart.some((item)=> item._id === product._id)
 if(!exists){
    setwishlist([...wishlist, product]);
  }};




  useEffect(() => {
    getProducts(category);
  }, [category]);
  

  const getProducts = async (category) => {
    try {
      const response = await axios.get(
        `http://localhost:3000/products/${category}`
      );

      setproducts(response.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-r from bg-indigo-400 via-blue-500 to-blue-950'>
      {/* Category Buttons */}
      <div className="flex justify-center gap-10 h-15 items-center bg-black/20 font-bold shadow-sm shadow-gray-500">
        <button  className={`cursor-pointer active:scale-95 hover:scale-110 transition duration-300 ${ category === "TV" ? "text-white" : "text-black"}`}
          // className="cursor-pointer active:scale-95 hover:scale-110 transition duration-300"
          onClick={() => setCategory("TV")}
        >
          TV
        </button>

        <button
          className={`cursor-pointer active:scale-95  hover:scale-110 transition duration-300 ${category==="Mobile" ? "text-white" : "text-black" }`}
          onClick={() => setCategory("Mobile")}
        >
          Mobile
        </button>

        <button
          className={`cursor-pointer active:scale-95  hover:scale-110 transition duration-300 ${category==="Laptop" ? "text-white" : "text-black" }`}
          onClick={() => setCategory("Laptop")}
        >
          Laptop
        </button>

        <button
          className={`cursor-pointer active:scale-95  hover:scale-110 transition duration-300 ${category==="Tablet" ? "text-white " : "text-black" }`}
          onClick={() => setCategory("Tablet")}
        >
          Tablet
        </button>
        <button 
        className={`cursor-pointer active:scale-95  hover:scale-110 transition duration-300 ${category==="Accessories" ? "text-white" : "text-black" }`}
        onClick={()=>setCategory("Accessories")}
        >
          Accessories
        </button>
      </div>

      {/* Animated Product Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.6,
    ease: "easeOut",
  }}
         
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6"
        >
          {products.map((item) => (
            <motion.div
              key={item._id}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl"
            >
              <img
                src={`http://localhost:3000/uploads/${item.image}`}
                alt={item.name}
                className="w-full h-50 object-contain pt-4 hover:scale-110 transition duration-500 ease-in-out"
              />

              <div className="p-4">
                <h2 className="text-xl font-bold text-gray-800">
                  {item.name}
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  {item.description}
                </p>

                <p className="text-lg font-semibold text-green-600 mt-3">
                  ₹{item.price}
                </p>

                <p className="text-sm text-gray-600">
                  Brand: <span className='font-semibold'>{item.brand }</span>
                </p>

                <p className="text-sm text-gray-600">
                  Category:<span className='font-semibold'> {item.category}</span>
                </p>

                <p className="text-sm text-gray-600 mb-4">
                  Stock: <span className='font-semibold'>{item.stock}</span>
                </p>

{/* wishlist button */}

                <button  onClick={()=>addtowishlist(item)} className='relative left-68 bottom-25'>
                  <FaHeart   className={`cursor-pointer active:scale-95 text-gray-900 ${    wishlist.some((wish) => wish._id === item._id) && "text-red-500"} `} />
                  </button>

{/* add to cart button */}
                <button
                  onClick={() => addtocart(item)}
                  className=" w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition active:scale-95 shadow-xl cursor-pointer "
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>


  
    {/* cart button */}
      <div onClick={()=>navigate("/Cart")} className='h-15 w-15 rounded-full bg-blue-800/90 flex justify-center items-center fixed bottom-10 right-10 active:scale-95 hover:scale-105 active:bg-blue-900 shadow-sm hover:shadow-2xl cursor-pointer transition duration-300'>
    <FaCartShopping className="h-6 w-6 text-white relative left-3  " />
   <p className="text-white font-bold bg-gray-800 rounded-full h-6 w-6 flex justify-center items-center relative bottom-6">
   {cart.length}
   </p>
   </div>
    </div>
  );
};

export default Products;