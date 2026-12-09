import React from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
const EmptyWishlist = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.6,
    ease: "easeOut",
  }}
    className="min-h-screen  flex justify-center items-center px-4 relative bottom-12 bg-gradient-to-b from-gray-100 to bg-blue-300">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-full max-w-lg text-center hover:shadow-2xl shadow-pink-400 transition duration-500 ">

        <div className="text-7xl mb-6">
          ❤️
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Your Wishlist is Empty
        </h1>

        <p className="text-gray-500 mb-8">
          Save your favorite products to your wishlist and shop them later.
        </p>

        <button
          onClick={() => navigate("/Products")}
          className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-lg font-semibold cursor-pointer transition duration-300 shadow-lg active:scale-95"
        >
          Browse Products
        </button>

      </div>
    </motion.div>
  );
};

export default EmptyWishlist;