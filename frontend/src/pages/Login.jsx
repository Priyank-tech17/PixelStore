import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import loginimage from '../assets/login.png'
import signupimage from '../assets/signup.png'
import { useNavigate } from 'react-router-dom';
const Login = () => {

const  navigate = useNavigate();

const [message, setmessage] = useState('')


const [email, setemail] = useState('')
const [password, setpassword] = useState('')

const [showpassword, setshowpassword] = useState(false)

const [signup, setsignup] = useState(false)



const hidepassword=()=>{
  setshowpassword(!showpassword)
}

const signuplogin=()=>{
  setsignup(!signup)
}



const handleSubmit=async(e)=>{
  try{
e.preventDefault();



let response =await axios.post(`http://localhost:3000/${signup ? "register" : "login"}`,{
  email,
  password})
  console.log(response.data)
 setmessage(response.data.message)
 localStorage.setItem('token',response.data.token)
 localStorage.setItem('email',response.data.existinguser.email)
navigate('/')

  } catch(err){
    console.log(err)
    setmessage(err.response.data.message)
  }
}




  //  bg-gradient-to-r from-indigo-400 via-blue-500 to-blue-950




  return (
   
  <div className="min-h-screen w-auto flex justify-center pt-10 items-center   bg-gradient-to-r from-indigo-400 via-blue-500 to-blue-950
   ">
  <div className="flex flex-col justify-center items-center h-140 w-120 rounded-2xl bg-gradient-to-b from-gray-100 to bg-blue-200  relative bottom-12 hover:scale-100 transition duration-700 shadow-sm shadow-blue-300 hover:shadow-2xl hover:shadow-blue-700 ">
    
    {/* Background Image */}
    <img
      className="h-15 w-auto transition-all duration-500 relative top-3 "
      src={signup ? signupimage : loginimage}
      alt="auth-banner"
    />

    {/* Heading Section */}
    <div className="flex flex-col justify-center items-center relative top-2">
      <div className="text-2xl font-bold">
        {signup ? "Join Us" : "Welcome Back"}
      </div>
      <p className="text-gray-600">
        {signup
          ? "Create your account to get started"
          : "Login to your account to continue"}
      </p>
    </div>

    {/* Form Section */}
    <form
      onSubmit={handleSubmit}
      className="flex flex-col  p-6   gap-6 transition duration-500 rounded-xl justify-center items-center w-full"
    >
      {/* Email Input */}
      <div className="flex flex-col w-100">
        <label className="font-semibold mb-2">Email</label>
        <input
          onChange={(e) => setemail(e.target.value)}
          className="h-15   rounded px-5 py-2 focus:ring-2 focus:ring-blue-900 transition duration-300 border"
          type="email"
          placeholder="Enter your email"
          value={email}
        />
      </div>

      {/* Password Input */}
      <div className="flex flex-col w-100 relative">
        <label className="font-semibold mb-2">Password</label>
        <input
          onChange={(e) => setpassword(e.target.value)}
          className="h-15  rounded px-5 py-2 focus:ring-2 focus:ring-blue-900 transition duration-300 border"
          type={showpassword ? "text" : "password"}
          value={password}
          placeholder="Enter your password"
        />
        <div
          onClick={hidepassword}
          className="absolute right-4 top-13 hover:scale-105 cursor-pointer"
        >
          {showpassword ? <FaEyeSlash /> : <FaEye />}
        </div>
      </div>

      <div className='flex w-100 items-start gap-4'>
        <label className='font-semibold'>Role</label>
        <select className='border border-black rounded-sm backdrop-blur-2xl bg-blue-100'
        // value={role}
        // onChange={(e) => setRole(e.target.value)}
    >
        <option className='transition-all duration-300 rounded-sm' value="user">User</option>
        <option className='transition-all duration-300 rounded-sm' value="admin">Admin</option>
    </select>
      </div>

      {/* Submit Button */}
      <button
        className="h-10 w-100 cursor-pointer bg-blue-800 text-white border shadow-2xl rounded-md active:scale-95 active:bg-gray-800 font-semibold active:text-white"
        type="submit"
      >
        {signup ? "Signup" : "Login"}
      </button>



       {/* Error Message */}
      <div className="text-red-500 h-2 font-semibold relative bottom-5 right-30 ">
        {message}
      </div>


      {/* forget password */}
      <p onClick={()=>navigate('/ForgetPassword')} 
       className='relative h-2 bottom-13 left-33 text-gray-700 cursor-pointer active:scale-95 active:text-black transition duration-500'>
        Forget Password?
        </p>




      {/* Switch Signup/Login */}
      <p className="transition-all duration-300 ease-in-out h-3 relative bottom-9">
        {signup ? "Don't have an account?" : "Already have an account?"}{" "}
        <span
          onClick={signuplogin}
          className="font-semibold active:scale-95 cursor-pointer"
        >
          {signup ? "Login" : "Signup"}
        </span>
      </p>

     
    </form>
  </div>
</div>

  )
}

export default Login
