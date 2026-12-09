import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainNavigation from './components/MainNavigation';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart'
import WishList from './pages/WishList'
import Login from './pages/Login'
import Register from './pages/Register'
import About from './pages/About'
import Contact from './pages/Contact'
import Services from './pages/Services'
import { useState, useEffect } from 'react';
import Addproduct  from './admin/addproduct';
import Profile from './pages/Profile';
import OtpLogin from './pages/OtpLogin';
import ForgetPassword from './pages/ForgetPassword';
import ResetPassword from './pages/ResetPassword';
import Address from './pages/Address';
import Payment from './pages/payment';

const App = () => {



// const [cart, setcart] = useState([])

const [cart, setcart] = useState(() => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
});


  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

    const addtocart = (product) => {
    const exists = cart.filter((item) => item._id === product._id);

    if (exists.length === 0) {
      setcart([...cart, product]);
    }
  };



// const [wishlist, setwishlist] = useState([])

const [wishlist, setwishlist] = useState(() => {
  const savedWishlist = localStorage.getItem("wishlist");
  return savedWishlist ? JSON.parse(savedWishlist) : [];
});

useEffect(() => {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}, [wishlist]);

  // const addtocart = (product) => {
  //   const exists = cart.filter((item) => item._id === product._id);
  //   if(exists.length ===0) {

  //    setcart([...cart, product]);
  // }};                                                                                                                                                                                      



const [showChatbot, setShowChatbot] = useState(false);

  

const router = createBrowserRouter([
    {
        path:'/',
        element:<MainNavigation/>,children:[
            {
                path:'/',
                element:<Home/>
            },
            {
                path:'/Products',
             element:<Products cart={cart} setcart={setcart} wishlist={wishlist} setwishlist={setwishlist} />
              
            },
            {
                path:'/Services',
                element:<Services/>
            },
            {
                path:'/Cart',
               element:<Cart cart={cart} setcart={setcart} wishlist={wishlist} setwishlist={setwishlist} />
             
            },
               { path: "/wishlist",
                 element: <WishList  cart={cart} setcart={setcart} wishlist={wishlist} setwishlist={setwishlist} addtocart={addtocart} />},
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
            
      {path: "/admin/add-product" ,element:<Addproduct/>},
      {path:"/Profile" , element:<Profile/>},
      {path: "/OtpLogin" ,element:<OtpLogin/>},
      {path: "/ForgetPassword" ,element:<ForgetPassword/>},
      {path:"/reset-password/:token" , element:<ResetPassword/>},
      {path:"/address" , element:<Address/>},
      {path:'/payment' , element:<Payment cart={cart} setcart={setcart}/> },
      // {path: '/Chatbot' , element:<Chatbot showChatbot={showChatbot} setShowChatbot={setShowChatbot}/>}

        ]
    }
])

  return (
    <div>
     <RouterProvider router={router}/>
    </div>
  )
}

export default App
