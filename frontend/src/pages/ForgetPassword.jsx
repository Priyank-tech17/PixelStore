import React, { useState , useEffect} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useLayoutEffect } from "react";

const ForgetPassword = () => {



    const navigate = useNavigate();


const [show, setShow] = useState(false)
useEffect(() => {
  const timer = setTimeout(() => {
    setShow(true);
  }, 3000);



  return () => clearTimeout(timer);
}, []);




    const [email, setEmail] = useState("");

    //used for loadspinner
    const [loading, setLoading] = useState(false);


    useEffect(() => {
  console.log("Hello");
}, []);



    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email) {
            return alert("Please enter your email");
        }

        try {

            setLoading(true);

            const response = await axios.post(
                "http://localhost:3000/forgot-password",
                { email }
            );

            alert(response.data.message);

            setEmail("");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }
            setLoading(false);
        
    };

    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">

            <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-8">

                <h1 className="text-3xl font-bold text-white text-center">
                    Forgot Password
                </h1>

                <p className="text-gray-400 text-center mt-3">
                    Enter your registered email address and we'll send you a password reset link.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                    <div>
                        <label className="block text-gray-300 mb-2 font-medium">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white outline-none focus:border-blue-500"
                        />
                        
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-800 text-white font-semibold rounded-lg cursor-pointer active:scale-95"
                    >
                        {loading ? "Sending..." : "Send Reset Link"}
                    </button>

                </form>

                <div
                    onClick={() => navigate("/login")}
                    className="text-center mt-6 text-white font-semibold cursor-pointer active:scale-95"
                >
          
                 {(loading) &&  <div className='h-6 w-6 border-t-transparent border-4 rounded-full border-blue-950 animate-spin relative bottom-15 left-10 '></div>}
                    ← Back to Login
                </div>

{show && <p className='text-white text-5xl absolute top-50'>Hello Priyank Welcomes you</p>}
            </div>

        </div>
    );
};

export default ForgetPassword;