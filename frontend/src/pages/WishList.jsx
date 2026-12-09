import React from 'react'
import EmptyWishlist  from '../components/emptyWishlist';
import { useState } from 'react';
import { FaCartShopping } from "react-icons/fa6";
import {useNavigate} from 'react-router-dom'
const WishList = ({cart, setcart ,wishlist , setwishlist,   addtocart}) => {


const navigate = useNavigate();


//it checks one by one 1!==2(true), 2!==2(false) so it remove this item  
   const removeFromwishlist = (id) => {
  setwishlist(wishlist.filter((item) => item._id !== id));

};



  
  return (
    <div className='min-h-screen bg-gradient-to-b from-gray-100 to bg-blue-300'>
        
          {/* Animated Product Grid */}
     
      <div
         
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6"
        >
          {wishlist.map((item) => (
            <div
              key={item._id}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl p-5"
            >
              <img
                src={`http://localhost:3000/uploads/${item.image}`}
                alt={item.name}
                className="w-full h-50 object-contain hover:scale-110 transition duration-300"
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
                  Brand: {item.brand}
                </p>

                <p className="text-sm text-gray-600">
                  Category: {item.category}
                </p>

                <p className="text-sm text-gray-600 mb-4">
                  Stock: {item.stock}
                </p>

                <button onClick={()=> removeFromwishlist(item._id)} className='font-semibold cursor-pointer active:scale-95 text-red-600 relative left-54 bottom-27'>Remove</button>
              

                <button
                  onClick={() => addtocart(item)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition active:scale-95 shadow-xl cursor-pointer active:scale-95"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
    {wishlist.length == 0 &&
    <EmptyWishlist/>}


  <div onClick={()=>navigate("/Cart")} className='h-15 w-15 rounded-full bg-blue-800/90 flex justify-center items-center fixed bottom-10 right-10 active:scale-95 hover:scale-105 active:bg-blue-900 shadow-sm hover:shadow-2xl cursor-pointer transition duration-300'>
    <FaCartShopping className="h-6 w-6 text-white relative left-3  " />
   <p className="text-white font-bold bg-gray-800 rounded-full h-6 w-6 flex justify-center items-center relative bottom-6">
   {cart.length}
   </p>
   </div>


    </div>

  )
}

export default WishList
