import React from 'react'
import { useState } from 'react'
import axios from 'axios'
const addproduct = () => {

const [onename, setonename] = useState('');
  const [onedescription, setonedescription] = useState('');
  const [oneprice, setoneprice] = useState('');
  const [onecategory, setonecategory] = useState('');
  const [onebrand, setonebrand] = useState('');
  const [onestock, setonestock] = useState('');
  const [oneimage, setoneimage] = useState(null)

  const handlesubmit = async (e) => {
    e.preventDefault();
         const formData = new FormData();

    formData.append("name", onename);
    formData.append("description", onedescription);
    formData.append("price", oneprice);
    formData.append("category", onecategory);
    formData.append("brand", onebrand);
    formData.append("stock", onestock);
    formData.append("image", oneimage);
    try {

      const response = await axios.post(
        "http://localhost:3000/addproduct",
        formData
      );

      console.log(response.data);

      // Clear form after successful submit
      setonename('');
      setonedescription('');
      setoneprice('');
      setonecategory('');
      setonebrand('');
      setonestock('');
      setoneimage('');

    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };


      
  
return (
  <div className="min-h-screen w-full bg-gray-100 flex justify-center items-center py-10">

    <form
      onSubmit={handlesubmit}
      className="w-[650px] bg-white rounded-2xl shadow-2xl p-10 flex flex-col gap-6"
    >

      <div className="text-center mb-4">
        <h1 className="text-3xl font-bold text-gray-800">
          Add Product
        </h1>
        <p className="text-gray-500 mt-2">
          Fill all product details below
        </p>
      </div>

      <input
        className="border border-gray-300 h-12 w-full px-5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
        type="text"
        placeholder="Product Name"
        value={onename}
        onChange={(e) => setonename(e.target.value)}
      />

      <input
        className="border border-gray-300 h-12 w-full px-5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
        type="text"
        placeholder="Description"
        value={onedescription}
        onChange={(e) => setonedescription(e.target.value)}
      />

      <input
        className="border border-gray-300 h-12 w-full px-5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
        type="number"
        placeholder="Price"
        value={oneprice}
        onChange={(e) => setoneprice(e.target.value)}
      />

      <input
        className="border border-gray-300 h-12 w-full px-5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
        type="text"
        placeholder="Category"
        value={onecategory}
        onChange={(e) => setonecategory(e.target.value)}
      />

      <input
        className="border border-gray-300 h-12 w-full px-5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
        type="text"
        placeholder="Brand"
        value={onebrand}
        onChange={(e) => setonebrand(e.target.value)}
      />

      <input
        className="border border-gray-300 h-12 w-full px-5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
        type="number"
        placeholder="Stock"
        value={onestock}
        onChange={(e) => setonestock(e.target.value)}
      />

      <input
        className="border border-gray-300 h-12 w-full px-3 rounded-lg file:bg-blue-600 file:text-white file:border-0 file:px-4 file:py-2 file:rounded-md file:cursor-pointer"
        type="file"
        onChange={(e) => setoneimage(e.target.files[0])}
      />

      <button
        className="bg-blue-600 text-white h-12 w-full rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-lg"
        type="submit"
      >
        Add Product
      </button>

    </form>

  </div>
);
}

export default addproduct
