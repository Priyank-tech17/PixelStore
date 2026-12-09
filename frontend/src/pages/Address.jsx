import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios'
const Address = () => {
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    email: "",
    house: "",
    area: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    type: "Home",
  });

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };






  
  const handleSubmit =async (e) => {
    e.preventDefault();

    if (
      !address.fullName || !address.phone || !address.house || !address.area || !address.city || !address.state || !address.pincode
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try{
         const res = await axios.post("http://localhost:3000/saveaddress",
      address)
console.log(res.data.message)
          alert(res.data.message);
          navigate("/payment");
          
    }catch(err){
      console.log(err)
  alert("Failed to save address.");
    }

    localStorage.setItem("address", JSON.stringify(address));

    alert("Address Saved Successfully!");

    navigate("/payment");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 ">

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition duration-300">

        <h1 className="text-3xl font-bold mb-2">
          Delivery Address
        </h1>

        <p className="text-gray-500 mb-8">
          Please enter your shipping address.
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-5"
        >

          {/* Full Name */}
          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={address.fullName}
              onChange={handleChange}
              placeholder="Enter Full Name"
              className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-2 font-medium">
              Mobile Number
            </label>

            <input
              type="tel"
              name="phone"
              value={address.phone}
              onChange={handleChange}
              placeholder=" +91 XXXXXXXXXX"
              className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={address.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* House */}
          <div>
            <label className="block mb-2 font-medium">
              House / Flat No.
            </label>

            <input
              type="text"
              name="house"
              value={address.house}
              onChange={handleChange}
              placeholder="Flat No. / House No."
              className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Landmark */}
          <div>
            <label className="block mb-2 font-medium">
              Landmark
            </label>

            <input
              type="text"
              name="landmark"
              value={address.landmark}
              onChange={handleChange}
              placeholder="Nearby Landmark"
              className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Street */}
          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">
              Street / Area
            </label>

            <textarea
              rows={3}
              name="area"
              value={address.area}
              onChange={handleChange}
              placeholder="Street, Area, Locality"
              className="w-full border rounded-xl p-3 outline-none resize-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* City */}
          <div>
            <label className="block mb-2 font-medium">
              City
            </label>

            <input
              type="text"
              name="city"
              value={address.city}
              onChange={handleChange}
              placeholder="City"
              className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* State */}
          <div>
            <label className="block mb-2 font-medium">
              State
            </label>

            <input
              type="text"
              name="state"
              value={address.state}
              onChange={handleChange}
              placeholder="State"
              className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Pincode */}
          <div>
            <label className="block mb-2 font-medium">
              Pincode
            </label>

            <input
              type="number"
              name="pincode"
              value={address.pincode}
              onChange={handleChange}
              placeholder="395004"
              className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Address Type */}
          <div>
            <label className="block mb-2 font-medium">
              Address Type
            </label>

            <select
              name="type"
              value={address.type}
              onChange={handleChange}
              className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500 px-2"
            >
              <option>Home</option>
              <option>Office</option>
              <option>Other</option>
            </select>
          </div>

     
   

          {/* Buttons */}
          <div className="md:col-span-2 flex justify-end gap-4 mt-4">

            <button onClick={()=>navigate('/Cart')}
              type="reset"
              className="px-6 py-3 rounded-xl border border-gray-300 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
            
              type="submit"
              className="px-8 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Save Address
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default Address;