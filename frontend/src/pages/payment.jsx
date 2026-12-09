import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const payment = ({ cart = [], setcart }) => {
  const navigate = useNavigate();

  const address = JSON.parse(localStorage.getItem("address")) || {};

  const totalPrice = cart.reduce(
    (total, item) => total + Number(item.price || 0),
    0
  );

  const handlePayment = async () => {
      const { data } = await axios.post(
        "http://localhost:3000/api/payment/create-order",
        {
          amount: totalPrice,
        }
      );
  try {
  
      const options = {
        key: "rzp_test_TKOv4VoZOT2elf", // Replace with your Razorpay Key ID
        amount: data.amount,
        currency: data.currency,
        name: "My Store",
        description: "Order Payment",
        order_id: data.id,

        handler: async function (response) {
          alert("Payment Successful!");

          console.log(response);

          // TODO:
          // Call your backend verify-payment API here.

          localStorage.removeItem("cart");

          if (setcart) {
            setcart([]);
          }

          navigate("/ordersuccess");
        },

        theme: {
          color: "#2563eb",
        },
      };

      const razor = new window.Razorpay(options);
      razor.open();

    } catch (err) {
      console.log(err);
  console.log(err.response);
  console.log(err.response?.data);

  alert("Unable to start payment.");
}
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-8">

          <h1 className="text-3xl font-bold mb-6">
            Order Summary
          </h1>

          <div className="border rounded-xl p-5 mb-8">
            <h2 className="text-xl font-semibold mb-3">
              Delivery Address
            </h2>

            <p><b>{address.fullName}</b></p>
            <p>{address.house}</p>
            <p>{address.area}</p>
            <p>{address.city}, {address.state}</p>
            <p>{address.pincode}</p>
            <p>{address.phone}</p>
          </div>

          <div className="border rounded-xl p-5">
            <h2 className="text-xl font-semibold mb-4">
              Products
            </h2>

            {
              cart.length === 0 ? (
                <p>No Products</p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item._id}
                    className="flex justify-between border-b py-3"
                  >
                    <div className="flex gap-3 items-center">
                      <img
                        src={`http://localhost:3000/uploads/${item.image}`}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />

                      <div>
                        <h3 className="font-semibold">
                          {item.name}
                        </h3>

                        <p className="text-gray-500">
                          {item.brand}
                        </p>
                      </div>
                    </div>

                    <h3 className="font-semibold">
                      ₹{item.price}
                    </h3>
                  </div>
                ))
              )
            }
          </div>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 h-fit sticky top-8">

          <h2 className="text-2xl font-bold mb-6">
            Payment Summary
          </h2>

          <div className="flex justify-between mb-3">
            <span>Subtotal</span>
            <span>₹{totalPrice}</span>
          </div>

          <div className="flex justify-between mb-3">
            <span>Delivery</span>
            <span className="text-green-600">
              FREE
            </span>
          </div>

          <div className="border-t pt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>

          <button
            onClick={handlePayment}
            className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold active:scale-95 cursor-pointer transition duration-300"
          >
            Pay Securely with Razorpay
          </button>

        </div>

      </div>
    </div>
  );
};

export default payment;