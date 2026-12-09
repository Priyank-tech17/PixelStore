import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const ResetPassword = () => {

    const { token } = useParams();
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!password || !confirmPassword) {
            return alert("Please fill all fields");
        }

        if (password !== confirmPassword) {
            return alert("Passwords do not match");
        }

        try {
            setLoading(true);

            const response = await axios.post(
                `http://localhost:3000/reset-password/${token}`,
                {
                    password,
                }
            );

            alert(response.data.message);

            navigate("/login");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">

                <h2 className="text-3xl font-bold text-center mb-6">
                    Reset Password
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-4">
                        <label className="block mb-2 font-medium">
                            New Password
                        </label>

                        <input
                            type="password"
                            className="w-full border rounded-lg p-3 outline-none"
                            placeholder="Enter new password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                        />
                        
                    </div>

                    <div className="mb-6">
                        <label className="block mb-2 font-medium">
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            className="w-full border rounded-lg p-3 outline-none"
                            placeholder="Confirm password"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
                    >
                        {loading ? "Resetting..." : "Reset Password"}
                    </button>

                </form>

            </div>

        </div>
    );
};

export default ResetPassword;