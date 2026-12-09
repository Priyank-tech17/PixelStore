import React from 'react'
import EmptyCart from '../assets/EmptyCart';
import {useNavigate} from 'react-router-dom'

const Cart = ({cart, setcart}) => {


const navigate = useNavigate();

  //⚠️⚠️⚠️
  // for remove the item from a cart
  // the filter used to check a condition if condition meet then keeps the items in the array otherwise remove from a cart
  // and the filter checks condition one by one by to each item
  // here EX= 1 !==2    so 1 is not equal to 2 ✅   so keeps the item in the array
  const removeFromCart = (id) => {
  setcart(cart.filter((item) => item._id !== id));

};




// for total price
  const total = cart.reduce((total,item)=>total+item.price,0)
   

//bill calculation

const subtotal=total

const discount = subtotal >= 50000 ? 5000 : 1000;

const shipping = subtotal > 999 ? 0 : 500;

const platformFee = 10;

const gst = Math.round((subtotal - discount) * 0.18);

const finalTotal =
  subtotal - discount + shipping + platformFee + gst;

  return (
    <div className=' min-h-screen w-full flex flex-col items-center  bottom-5 bg-gradient-to-b from-gray-100 to bg-blue-300 overflow-auto'>

{cart.map((product,index) => (
  <div
    key={product._id}
    className="group flex items-center  gap-6 my-10 w-300   bg-white rounded-2xl p-4 mx-5  mb-4 shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300"
  >
    {/* Image */}
  <img
  src={`http://localhost:3000/uploads/${product.image}`}
 className="w-32 h-32 object-contain rounded-lg"
/>

    {/* Info */}
    <div className="flex-1 min-w-0">
      <h4 className="text-base font-semibold text-gray-900 truncate">
        {product.name}
      </h4>
      <p className="text-sm text-gray-500 line-clamp-2 mt-1">
        {product.description}
      </p>
      <div className="flex items-center gap-2 mt-2">
        <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
          {product.brand}
        </span>
        <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
          {product.category}
        </span>
      </div>
    </div>

    {/* Price */}
    <div className="text-right">
      <p className="text-lg font-bold text-gray-900">
        ₹{product.price.toLocaleString()}
      </p>
    
     <button  onClick={() => removeFromCart(product._id)} className='text-red-500 font-bold text-sm active:scale-95 cursor-pointer'>
    Remove
  </button>


    </div>
  
  </div>
))}
{/* 
//bill generation code */}
{cart.length > 0 && (
  <div className="flex justify-center my-10 shadow-xl hover:shadow-2xl transition duration-300 shadow-blue-900 rounded-2xl">

    <div className="w-300 bg-white rounded-2xl shadow-xl border p-8">

      <h2 className="text-2xl font-bold border-b pb-4 mb-6">
        Order Summary
      </h2>

      <div className="space-y-4">

        <div className="flex justify-between">
          <p>Subtotal</p>
          <p>₹{subtotal.toLocaleString()}</p>
        </div>

        <div className="flex justify-between text-green-600">
          <p>Product Discount</p>
          <p>-₹{discount.toLocaleString()}</p>
        </div>

        <div className="flex justify-between">
          <p>Shipping Charges</p>

          <p className="font-semibold">
            {shipping === 0 ? "FREE" : `₹${shipping}`}
          </p>
        </div>

        <div className="flex justify-between">
          <p>Platform Fee</p>
          <p>₹{platformFee}</p>
        </div>

        <div className="flex justify-between">
          <p>GST (18%)</p>
          <p>₹{gst.toLocaleString()}</p>
        </div>

        <hr className="my-4"/>

        <div className="flex justify-between text-2xl font-bold text-blue-700">
          <p>Total Amount</p>
          <p>₹{finalTotal.toLocaleString()}</p>
        </div>

      </div>

      <button onClick={()=> navigate('/address')} className="w-full mt-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition duration-500 active:scale-95 cursor-pointer ">
        Proceed To Checkout
      </button>

      <div className="mt-6 text-sm text-gray-500 space-y-2">

        <p>🔒 Secure Payment</p>

        <p>🚚 Free Delivery on orders above ₹999</p>

        <p>🛡 1 Year Brand Warranty</p>

        <p>🔄 7 Days Replacement</p>

      </div>

    </div>

  </div>
)}



{/* 
{cart.length > 0 && <div className='w-full flex justify-center my-10 cursor-pointer'>
 <p className='text-3xl w-150 justify-center h-17 border-blue-700 shadow-xl hover:shadow-2xl hover:shadow-blue-600 duration-300 transition items-center rounded-2xl   font-bold text-white bg-gradient-to-r from-indigo-500  to-blue-600  flex  '>Total: <span className='font-semibold' >₹ {total} </span></p>
</div>} */}

{cart.length == 0 ?
<EmptyCart/> : null}







  </div>
  )
}

export default Cart
