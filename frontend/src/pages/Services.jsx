import React from 'react'
import herovideo from '../assets/video.mp4'
const Services = () => {
  return (
    <div className='min-h-screen'>
       <div className='flex justify-center items-center  '>
            <video className='min-h-screen w-full z-10' autoPlay loop muted src={herovideo}></video>
            <div className='flex flex-col justify-start w-150 gap-5 bg-black/90 px-10 py-10 rounded-2xl absolute top-50  z-80 shadow-2xl shadow-gray-500 '>
            <div className='text-3xl font-bold text-white  z-60'>Build the Future with Intelligent Technology</div>
            <p className='text-gray-300  '>Discover innovative solutions powered by modern technology. Experience seamless performance, intuitive design, and next-generation digital experiences built to help your business grow.</p>
            <button className='h-15 w-50 bg-gray-900 shadow-2xl border border-white active:bg-gray-800 
              text-white font-bold rounded-2xl active:scale-95  flex justify-center items-center'>Welcome Back</button>
           </div>
          </div>
    </div>
  )
}

export default Services
