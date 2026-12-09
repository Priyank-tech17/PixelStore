import React from "react";
import {
  FaUserCircle,
  FaShoppingBag,
  FaHeart,
  FaMapMarkerAlt,
  FaCreditCard,
  FaLock,
  FaBell,
  FaSignOutAlt,
  FaChevronRight,
} from "react-icons/fa";
import {useNavigate} from 'react-router-dom'

const Profile = () => {

    const email = localStorage.getItem('email');

    console.log(email)

const navigate = useNavigate()

  const user = {
    name: "Priyank",
    email: "priyank@gmail.com",
    phone: "+91 9876543210",
  };

  const menu = [
    {
      icon: <FaShoppingBag />,
      title: "My Orders",
      desc: "Track, return or buy again",
    },
    {
      icon: <FaHeart />,
      title: "Wishlist",
      desc: "Saved products",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Addresses",
      desc: "Manage delivery address",
    },
    {
      icon: <FaCreditCard />,
      title: "Payment Methods",
      desc: "Cards & UPI",
    },
    {
      icon: <FaBell />,
      title: "Notifications",
      desc: "Offers & updates",
    },
    {
      icon: <FaLock />,
      title: "Privacy & Security",
      desc: "Password & account security",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-white py-10 px-5">

      <div className="max-w-5xl mx-auto">

        {/* Profile Card */}

        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 flex flex-col md:flex-row items-center justify-between">

          <div className="flex items-center gap-6">

            <img
              src="/profile.png"
              alt=""
              className="w-28 h-28 rounded-full border-4 border-blue-500 object-cover"
            />

            <div>
              <h1 className="text-3xl font-bold">
                {user.name}
              </h1>

              <p className="text-gray-400 mt-1">
                {email}
              </p>

              <p className="text-gray-400">
                {user.phone}
              </p>

              <button className="mt-5 px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:scale-105 duration-300">
                Edit Profile
              </button>
            </div>

          </div>

          <div className="mt-8 md:mt-0 text-center">

            <h2 className="text-5xl font-bold text-blue-400">
              28
            </h2>

            <p className="text-gray-400">
              Orders
            </p>

          </div>

        </div>

        {/* Menu */}

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          {menu.map((item, index) => (

            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 flex justify-between items-center hover:border-blue-500 hover:scale-[1.02] duration-300 cursor-pointer"
            >

              <div className="flex items-center gap-5">

                <div className="w-14 h-14 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center text-2xl">
                  {item.icon}
                </div>

                <div>

                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 text-sm">
                    {item.desc}
                  </p>

                </div>

              </div>

              <FaChevronRight />

            </div>

          ))}

        </div>

        {/* Logout */}

        <button  onClick={()=>{localStorage.removeItem('token');window.location.reload(); }} onClick={()=>navigate('/')} 
          className="mt-10 w-full py-4 rounded-xl bg-red-500 hover:bg-red-600 duration-300 flex justify-center items-center gap-3 font-semibold"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </div>
  );
};

export default Profile;