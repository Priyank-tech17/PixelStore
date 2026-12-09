import React from "react";
import { motion,AnimatePresence, easeInOut } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Chatbot from "./Chatbot";
import  { useState } from "react";
import {
  FaArrowRight,
  FaShippingFast,
  FaHeadset,
  FaUndo,
  FaShieldAlt,
} from "react-icons/fa";


import Mobile from "../assets/16pro.webp";
import Laptop from "../assets/asus-tuf-gaming-a15-fa506ncr-hn054w-1200x900h.jpg";
import Tv from "../assets/bravia.webp";
import Tablet from "../assets/OIP (5).webp";
import Accessories from "../assets/pb.webp";
import backgroundbg from '../assets/backgroundbg.png'
import { TbMessageChatbotFilled } from "react-icons/tb";
import { useEffect } from "react";
import headphone from '../assets/background/headphone.png'
import laptop from '../assets/background/laptop.png'
import tv from '../assets/background/tv.png'
import watch from '../assets/background/watch.png'
import phone from '../assets/background/phone.png'
import LiveBg from '../components/ui/LiveBackground';

const Home = () => {
  


const [showChatbot, setShowChatbot] = useState(false);



const [chatbot, setchatbot] = useState(false)


  
const navigate = useNavigate()



const handleMouseEnter = () => {
  setchatbot(true);

  setTimeout(() => {
    setchatbot(false);
  }, 2000);
};




  const categories = [
    {
      title: "Mobile",
      image: Mobile,
    },
    {
      title: "Laptop",
      image: Laptop,
    },
    {
      title: "TV",
      image: Tv,
    },
    {
      title: "Tablet",
      image: Tablet,
    },
    {
      title: "Accessories",
      image: Accessories,
    },
  ];




const [current, setcurrent] = useState(0);


  const backgroundimage = [
    headphone,
    laptop,
    tv,
    watch,
    phone
  ]


useEffect(() => {
  const interval = setInterval(()=>{
    setcurrent((prev)=>(prev + 1)%backgroundimage.length);
  },7000);
  return ()=>clearInterval(interval);
}, [])






      
  const brands = [
    "Apple",
    "Samsung",
    "Dell",
    "HP",
    "ASUS",
    "Lenovo",
  ];







  return (
    <div className="bg-slate-50">

      {/* HERO */}

     <section className="relative min-h-screen flex items-center">
      <div className="absolute inset-0 z-0">
    <LiveBg />
  </div>

  <div className="absolute right-10 top-20 w-180 h-120">

  <AnimatePresence mode="wait">
    <motion.div
      key={current}
      initial={{ x: 500, opacity: 0 ,scale:0.70}}
      animate={{ x: 0, opacity: 1 ,scale:1}}
      exit={{ x: -90, opacity: 0,scale:0.90 }}
      transition={{
        duration: 1.9,
        ease: [0.27, 1, 0.36, 1],
      }}
      className="absolute inset-0"
    >

      {/* ONLY glow is blurred */}
      <div className="absolute -inset-3 rounded-xl bg-blue-500/30 blur-2xl animate-pulse" />

      {/* Image stays sharp */}
      <img
        src={backgroundimage[current]}
        className="absolute w-180 h-120 z-10 object-cover rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
      />

    </motion.div>
  </AnimatePresence>

</div>



<div className='flex gap-2 absolute top-145 right-90 z-80'>
{backgroundimage.map((image,index)=>(
  <button key={index}
 onClick={() => {
        console.log("BUTTON CLICKED", index);
        setcurrent(index);
      }}
  className={index===current ? "text-white font-extrabold  " :"text-gray-500 cursor-pointer active:scale-95" }
    
  >
  ●
  </button>
))}
</div>

      {/* <div className="flex gap-2 absolute top-10">
        {backgroundimage.map((image, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={index === current ? "text-black font-extrabold" : "text-gray-500"}
          >
            ●
          </button>
        ))}
      </div> */}

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-16 items-center z-60">



<motion.div
drag
dragConstraints={{ top: -200,left:-200,right:100,bottom:100}}
dragSnapToOrigin
  onMouseEnter={handleMouseEnter}

  
  className="fixed right-12 bottom-6 h-15 w-15 rounded-full bg-gradient-to-r from-pink-600 to-blue-700 justify-center items-center flex cursor-pointer active:scale-90  z-50"
>


  
{/* for chatbot message shows or not  */}
{chatbot &&
<p className='bg-white/20 text-gray-200 px-1 rounded text-sm shadow-xl  flex absolute right-0 bottom-17'>Chatbot</p>
}

  <TbMessageChatbotFilled className="w-7 h-7 text-white" />

</motion.div>


{/* /* we are able to pass the function as a props when we render the component otherwise not */ }
{showChatbot   && (
  <Chatbot  setShowChatbot={setShowChatbot}/>
)}


          <motion.div
            initial={{ opacity: 0, x: -1000 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.9, ease: [0.13, 1, 0.36, 1] }}
            exit={{ opacity:0,x:-1000}}
            className='relative right-10 bottom-8'
          >

            <span className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-900 duration-300 transition">
              New Collection 2026
            </span>

            <h1 className="text-6xl font-extrabold  mt-8 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-red-400">

              Upgrade Your

              <span className="block text-blue-600">
                Digital Lifestyle
              </span>

            </h1>

       <p className="text-gray-300 mt-7 text-lg">

              Discover premium laptops, mobiles, televisions,
              tablets and accessories from the world's
              leading brands.

            </p>

            <div className="flex gap-5 mt-10">

              <button onClick={()=> navigate('/Products')} className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-xl text-white font-semibold flex items-center gap-3 cursor-pointer active:scale-95 hover:scale-110">

                Shop Now

                <FaArrowRight />

              </button>

              <button onClick={()=> navigate('/contact')} className="border border-white px-8 py-4 rounded-xl font-semibold text-white hover:bg-gradient-to-r from-black to-blue-900 hover:font-semibold active:scale-95 cursor-pointer hover:scale-110    transition h-0.5032">
contact us

              </button>

            </div>

            <div className="grid grid-cols-3 mt-7 gap-8">

              <div>

                <h2 className="text-4xl font-bold text-blue-500">
                  500+
                </h2>

                <p className="text-gray-400">
                  Products
                </p>

              </div>

              <div>

                <h2 className="text-4xl font-bold text-blue-500">
                  100+
                </h2>

                <p className="text-gray-400">
                  Brands
                </p>

              </div>

              <div>

                <h2 className="text-4xl font-bold text-blue-500">
                  15K+
                </h2>

                <p className="text-gray-400">
                  Customers
                </p>

              </div>

            </div>

          </motion.div>

          <motion.div

            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}

            className="flex justify-center"

          >


          </motion.div>

        </div>


      </section>

      {/* WHY CHOOSE US */}

      <section className="py-16 bg-white">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-slate-100 rounded-2xl p-8 text-center hover:shadow-xl transition">

            <FaShippingFast className="text-5xl text-blue-600 mx-auto" />

            <h2 className="text-xl font-bold mt-5">

              Free Delivery

            </h2>

            <p className="text-gray-500 mt-3">

              Fast delivery across India.

            </p>

          </div>

          <div className="bg-slate-100 rounded-2xl p-8 text-center hover:shadow-xl transition">

            <FaShieldAlt className="text-5xl text-blue-600 mx-auto" />

            <h2 className="text-xl font-bold mt-5">

              Secure Payment

            </h2>

            <p className="text-gray-500 mt-3">

              100% safe transactions.

            </p>

          </div>

          <div className="bg-slate-100 rounded-2xl p-8 text-center hover:shadow-xl transition">

            <FaUndo className="text-5xl text-blue-600 mx-auto" />

            <h2 className="text-xl font-bold mt-5">

              Easy Returns

            </h2>

            <p className="text-gray-500 mt-3">

              Hassle free return policy.

            </p>

          </div>

          <div className="bg-slate-100 rounded-2xl p-8 text-center hover:shadow-xl transition">

            <FaHeadset className="text-5xl text-blue-600 mx-auto" />

            <h2 className="text-xl font-bold mt-5">

              24/7 Support

            </h2>

            <p className="text-gray-500 mt-3">

              Dedicated customer support.

            </p>

          </div>

        </div>

      </section>

      {/* SHOP BY CATEGORY */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold text-center">

            Shop By Category

          </h1>

          <p className="text-gray-500 text-center mt-5">

            Explore products from your favourite category.

          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mt-16 ">

            {categories.map((item, index) => (

              <div onClick={()=>navigate('/Products')}

                key={index}

                className=" hover:scale-110 bg-white  rounded-3xl shadow-lg hover:shadow-2xl transition overflow-hidden group cursor-pointer"

              >

                <div className="overflow-hidden">

                  <img

                    src={item.image}

                    alt=""

                    className="h-56 w-full object-contain p-8 group-hover:scale-110 transition duration-500"

                  />

                </div>

                <div className="pb-8 text-center">

                  <h2 className="text-2xl font-bold  text-black  ">

                    {item.title}

                  </h2>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

            {/* TOP BRANDS */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold text-center">
            Top Brands
          </h1>

          <p className="text-gray-500 text-center mt-5">
            Shop from the world's most trusted technology brands.
          </p>



  
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mt-16">
      {brands.map((brand, index) => (
        <div
          key={index}
          className="bg-white h-32 rounded-2xl flex items-center justify-center hover:bg-gradient-to-r from-blue-700 to-blue-950 hover:text-white transition-all duration-600 shadow-lg cursor-pointer"
        >
          <h2 className="text-2xl font-bold">
            {brand}
          </h2>
        </div>
      ))}
    </div>
  </div>


      </section>

      {/* SPECIAL OFFER */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-16 text-center text-white shadow-2xl">

            <h2 className="text-5xl font-extrabold">

              MEGA ELECTRONICS SALE

            </h2>

            <p className="text-xl mt-6">

              Save up to 50% on Laptops, Mobiles,
              TVs and Accessories.

            </p>

            <button className="mt-10 bg-white text-blue-700 px-10 py-4 rounded-xl font-bold hover:scale-105 transition">

              Shop Deals

            </button>

          </div>

        </div>

      </section>

      {/* CUSTOMER REVIEWS */}

      <section className="py-24 bg-slate-100">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold text-center">

            Happy Customers

          </h1>

          <p className="text-center text-gray-500 mt-5">

            Thousands of customers trust our products.

          </p>

          <div className="grid md:grid-cols-3 gap-10 mt-16">

            <div className="bg-white p-10 rounded-2xl shadow-lg">

              <h2 className="text-yellow-500 text-2xl">

                ★★★★★

              </h2>

              <p className="mt-5 text-gray-600">

                Amazing laptop quality and super fast delivery.
                Highly recommended.

              </p>

              <h3 className="font-bold mt-6">

                Rahul Patel

              </h3>

            </div>

            <div className="bg-white p-10 rounded-2xl shadow-lg">

              <h2 className="text-yellow-500 text-2xl">

                ★★★★★

              </h2>

              <p className="mt-5 text-gray-600">

                Best prices compared to other stores.
                Customer support is excellent.

              </p>

              <h3 className="font-bold mt-6">

                Priya Shah

              </h3>

            </div>

            <div className="bg-white p-10 rounded-2xl shadow-lg">

              <h2 className="text-yellow-500 text-2xl">

                ★★★★★

              </h2>

              <p className="mt-5 text-gray-600">

                Easy ordering process and genuine products.
                Will definitely shop again.

              </p>

              <h3 className="font-bold mt-6">

                Amit Kumar

              </h3>

            </div>

          </div>

        </div>




      </section>
            {/* NEWSLETTER */}

      <section className="py-24 bg-blue-700">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold text-white">

            Stay Updated

          </h2>

          <p className="text-blue-100 mt-5 text-lg">

            Subscribe to receive the latest offers,
            discounts and new product updates.

          </p>

          <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">

            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white rounded-xl px-6 py-4 outline-none w-full md:w-[420px]"
            />

            <button className="bg-black hover:bg-slate-900 transition text-white px-8 py-4 rounded-xl font-semibold">

              Subscribe

            </button>

          </div>

        </div>

      </section>





      {/* FOOTER */}

      <footer className="bg-slate-950 text-white pt-20 pb-10">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          <div>

            <h2 className="text-3xl font-bold text-blue-500">

                PixelStore

            </h2>

            <p className="text-gray-400 mt-6 leading-8">

              Discover premium electronics including
              laptops, mobiles, televisions, tablets
              and accessories at the best prices.

            </p>

          </div>

          <div>

            <h3 className="text-xl font-bold mb-6">

              Quick Links

            </h3>

            <ul className="space-y-4 text-gray-400">

              <li onClick={()=>navigate('/')} className="hover:text-white cursor-pointer">
                Home
              </li>

              <li onClick={()=>navigate('/Products')} className="hover:text-white cursor-pointer">
                Products
              </li>

              <li onClick={()=>navigate('/About')} className="hover:text-white cursor-pointer">
                About us
              </li>

              <li onClick={()=>navigate('/Contact')} className="hover:text-white cursor-pointer">
                Contact
              </li>

            </ul>

          </div>

          <div>

            <h3 className="text-xl font-bold mb-6">

              Customer Service

            </h3>

            <ul className="space-y-4 text-gray-400">

              <li className="hover:text-white cursor-pointer">
                Help Center
              </li>

              <li className="hover:text-white cursor-pointer">
                Returns
              </li>

              <li className="hover:text-white cursor-pointer">
                Privacy Policy
              </li>

              <li className="hover:text-white cursor-pointer">
                Terms & Conditions
              </li>

            </ul>

          </div>

          <div>

            <h3 className="text-xl font-bold mb-6">

              Contact

            </h3>

            <p className="text-gray-400">

              📍 Surat, Gujarat

            </p>

            <p className="text-gray-400 mt-3">

              📧 PixelStore@gmail.com

            </p>

            <p className="text-gray-400 mt-3">

              📞 +91 94281 421176

            </p>

          </div>

        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 text-center text-gray-500">

          © 2026 PixelStore. All Rights Reserved.

        </div>

      </footer>

    </div>
  );

};


export default Home;