import React from 'react'
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
const EmptyCart = () => {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen bg-gradient-to-b from-gray-100 to bg-blue-300 flex justify-center items-center px-4 ">
     
        <motion.div
       
          initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.6,
    ease: "easeOut",
  }}>
      <div className="bg-white shadow-xl hover:shadow-2xl shadow-blue-600 transition duration-500 rounded-2xl p-10 w-full max-w-lg text-center">

        <div className="text-7xl mb-6">
          🛒
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mb-8">
          Looks like you haven't added any products yet.
          Browse our collection and start shopping.
        </p>

        <button
          onClick={() => navigate("/Products")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 cursor-pointer rounded-lg font-semibold transition duration-300 shadow-lg active:scale-95"
        >
          Continue Shopping
        </button>

      </div></motion.div>
    </div>
  );
};

export default EmptyCart;