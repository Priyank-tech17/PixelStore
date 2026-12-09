

import { auth } from "../firebase";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";
import React, { useState, useRef } from "react";

const OtpLogin = () => {

    const recaptchaVerifier = useRef(null);

const [phone, setphone] = useState('');
const [otp, setotp] = useState('');



const sendOTP = async () => {
  try {
    if (!recaptchaVerifier.current) {
      recaptchaVerifier.current = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
        }
      );
    }

    const confirmation = await signInWithPhoneNumber(
      auth,
      phone,
      recaptchaVerifier.current
    );

    window.confirmationResult = confirmation;

    alert("OTP Sent Successfully");
  } catch (error) {
    console.log(error);
    alert(error.message);
  }
};


  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-900">
      <div className="bg-white p-8 rounded-xl w-96">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Mobile OTP Login
        </h2>

        <input
          type="tel"
          placeholder="+91XXXXXXXXXX"
          value={phone}
          onChange={(e)=>setphone(e.target.value)}
          className="border w-full p-3 rounded mb-4"
        />

        <div id="recaptcha-container"></div>

        <button onClick={sendOTP} className="bg-blue-600 text-white w-full p-3 rounded">
          Send OTP
        </button>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e)=>setotp(e.target.value)}
          className="border w-full p-3 rounded mt-5 mb-4"
        />

        <button className="bg-green-600 text-white w-full p-3 rounded">
          Verify OTP
        </button>
<div id="recaptcha-container"></div>
      </div>
    </div>
  );
};

export default OtpLogin;