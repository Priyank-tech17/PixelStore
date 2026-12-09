import React from 'react'

import logonav from '../assets/logonav.png'
import {useNavigate} from 'react-router-dom'
import { MdLogin } from "react-icons/md";
import { BiLogOut } from "react-icons/bi";
import Profile from "../assets/profile.png";
import { NavLink } from 'react-router-dom';
const Navbar = () => {

const navigate = useNavigate()

const token = localStorage.getItem('token')

console.log(token)
  return (
    <div className='bg-black relative z-50 backdrop:blur-lg '>
    <ul className='h-20 w-full flex justify-center items-center gap-8 text-white   '>
    <li className='flex absolute left-5'><img className='h-45 w-auto' src={logonav}></img></li>
        <li className='font-semibold hover:scale-110 transition duration-300 active:scale-95'><NavLink className={({isActive})=> isActive ? "border-b-3 border-white" : "text-white "} to={'/'}>Home</NavLink></li>
        <li className='font-semibold hover:scale-110 transition duration-300 active:scale-95'> <NavLink to={'/Products'} className={({isActive})=> isActive ? "border-b-3 border-white " : "text-white "}>Products</NavLink>  </li>
        <li className='font-semibold hover:scale-110 transition duration-300 active:scale-95'><NavLink to='/Cart' className={({isActive})=> isActive ? "border-b-3 border-white" : "text-white "}>Cart</NavLink> </li>
        <li className='font-semibold hover:scale-110 transition duration-300 active:scale-95'><NavLink to='/WishList' className={({isActive})=> isActive ? "border-b-3 border-white" : "text-white "}>WishList</NavLink>  </li>
         <li className='font-semibold hover:scale-110 transition duration-300 active:scale-95'>  <NavLink to="/about" className={({isActive})=> isActive ? "border-b-3 border-white" : "text-white "}>About</NavLink></li>
    <li className='font-semibold hover:scale-110 transition duration-300 active:scale-95'>  <NavLink to="/contact" className={({isActive})=> isActive ? "border-b-3 border-white " : "text-white  "}>Contact</NavLink></li>
     <li className='font-semibold hover:scale-110 transition duration-300 active:scale-95 absolute right-20'> 
     {(token) ? <NavLink className='text-red-400 hover:text-red-600 font-semibold flex' onClick={()=>{localStorage.removeItem('token');window.location.reload();}} >logout <BiLogOut className='flex relative top-0.5 left-0.5 text-xl' /></NavLink> 
     :<NavLink to="/login"  navigate='/' className='flex' >login
     <MdLogin className='flex relative top-0.5 left-0.5 text-xl '/></NavLink>}
      </li> 

{(token) ?  <li onClick={()=>navigate('/Profile')}><img src={Profile} className='w-9 h-auto absolute right-5 top-6 cursor-pointer active:scale-95 hover:scale-105 ' ></img></li> : null}
        </ul>  


     
    </div>

    
  )
}

export default Navbar
