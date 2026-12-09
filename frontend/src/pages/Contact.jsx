import React from "react";
import { useState } from "react";
import axios from 'axios'

const Contact = () => {


  const [fullname, setfullname] = useState('')
  const [email, setemail] = useState('')
  const [subject, setsubject] = useState('')
  const [message, setmessage] = useState('')

const [responsemessage, setresponsemessage] = useState('')

const handlesubmit=async(e)=>{
  try{
  e.preventDefault();
  const response = await axios.post('http://localhost:3000/addinquiry', {fullname,email,subject,message});
  console.log(response.data)
  
  setfullname('')
  setemail('')
  setsubject('')
  setmessage('')


      setresponsemessage(response.data.message)

          setTimeout(() => {
      setresponsemessage("");
    }, 3000);
   
console.log(response.data)

}catch(err){
  console.log(err)
  setresponsemessage(err.response.data.message)

   setTimeout(() => {
      setresponsemessage("");
    }, 3000);

}
}

  return (



    <div className="min-h-screen bg-gradient-to-b from-gray-100 via-blue-500 to-blue-800 py-16 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold text-gray-900">
            Contact Us
          </h1>

          <p className="mt-4 text-lg text-gray-800">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        {/* Main Section */}
        <div className="grid lg:grid-cols-2 gap-10 ">

          {/* Contact Form */}
          <div className="bg-white rounded-3xl  p-8 shadow-xl shadow-blue-500 hover:shadow-4xl hover:shadow-blue-800 transition duration-500  ">

            <h2 className="text-2xl font-semibold mb-6">
              Send a Message
            </h2>

            <form onSubmit={handlesubmit} className="space-y-5">

              <input onChange={(e)=>setfullname(e.target.value)}
                type="text"
                placeholder="Full Name"
                value={fullname}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600 transition duration-300"
              />

              <input onChange={(e)=>setemail(e.target.value)}
                type="email"
                value={email}
                placeholder="Email Address"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600 transition duration-300"
              />

              <input onChange={(e)=>setsubject(e.target.value)}
                type="text"
                value={subject}
                placeholder="Subject"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600 transition duration-300"
              />

              <textarea onChange={(e)=>setmessage(e.target.value)}
                rows="5"
                value={message}
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-blue-600 transition duration-300"
              ></textarea>

              <button type='submit'
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition duration-500 active:scale-95 hover:scale-105 cursor-pointer"
              >
                Send Message
              </button>
<p className='h-8 flex justify-center items-center text-red-500'>{responsemessage}</p>
            </form>

          </div>

          {/* Contact Info */}
          <div className="bg-white rounded-3xl shadow-xl shadow-blue-500 hover:shadow-2xl hover:shadow-blue-800 transition duration-500 p-8 
          ">

            <h2 className="text-2xl font-semibold mb-8">
              Get in Touch
            </h2>

            <div className="space-y-8">

              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  📍 Address
                </h3>
                <p className="text-gray-500 mt-2">
                  Surat, Gujarat, India
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  📧 Email
                </h3>
                <p className="text-gray-500 mt-2">
                  Priyankkansodiya@gmail.com
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  📞 Phone
                </h3>
                <p className="text-gray-500 mt-2">
                  +91 94281 42176
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  🕒 Working Hours
                </h3>
                <p className="text-gray-500 mt-2">
                  Monday – Saturday
                  <br />
                  9:00 AM – 7:00 PM
                </p>
              </div>

            </div>

          </div>

        </div>
        <div className='w-full flex justify-center text-3xl font-bold mt-15 text-gray-900 shadow-black '>
<p>📍 Our Location</p></div>
<div className='w-full flex justify-center items-center mt-10'>
 
<iframe  className='rounded-2xl h-150 w-300  shadow-xl shadow-blue-500 hover:shadow-2xl  hover:shadow-blue-800 transition duration-500 ' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.0686218117066!2d72.80849097504976!3d21.229127280470788!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04ea4314c0a11%3A0xd4235f9bede6f7ae!2sSuryam%20Residency!5e0!3m2!1sen!2sin!4v1785298856725!5m2!1sen!2sin"></iframe>
 </div>
      </div>
    
    </div>
  );
};

export default Contact;