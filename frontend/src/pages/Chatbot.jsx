import React, { useState } from "react";
import axios from "axios";

const Chatbot = ({ setShowChatbot }) => {


  
  const [message, setMessage] = useState("");


const [reply, setReply] = useState("");

const sendmessage =async () =>{
     const response = await axios.post("http://localhost:7000/chat", {
    message: message
});

setMessage('')

setReply(response.data.reply)
console.log("query sent successfully")



}




  return (
    <>
      {/* Chatbot fixed container */}
      <div className="fixed bottom-6 right-6 z-50 w-[380px] h-[600px]">

        {/* Chat Window */}
        <div className="w-full h-full bg-gray-100 rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col">

          {/* Header */}
          <div className="bg-gradient-to-r from-pink-600 to-red-500 text-white px-5 py-4 flex items-center justify-between">

            <div className="flex items-center gap-3">

              {/* Bot Avatar */}
              <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center text-2xl">
                🤖
              </div>

              <div>
                <h2 className="font-bold text-lg">
                  PixelStore AI
                </h2>

                <div className="flex items-center gap-2 text-sm text-white/80">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  Online
                </div>
              </div>

            </div>

            {/* Close Button */}
           <button
  onClick={()=>setShowChatbot(false)}
  type="button"
  className="text-xl hover:bg-white/20 w-9 h-9 rounded-full cursor-pointer active:scale-95 transition duration-300"
>
  ×
</button>

          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-transparent">

            {/* Bot Message */}
            <div className="flex items-start gap-2">

              <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center">
                🤖
              </div>

              <div className="bg-white/80 px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm max-w-[75%]">

                <p className="text-sm text-gray-700">
                  {reply}
                </p>

                <p className="text-sm text-gray-700 mt-1">
                  How can I help you today?
                </p>

              </div>

            </div>

            {/* Suggested Questions */}
            <div className="pt-2">

              <p className="text-xs text-gray-400 mb-2">
                Try asking
              </p>

              <div className="flex flex-wrap gap-2">

              <div  onClick={()=>setMessage("list of products")}    className="bg-white/70 border border-white/40 px-3 py-2 rounded-full text-xs hover:border-pink-400 hover:text-pink-600 transition"
              >
                
                  🛍️ Show products 
              </div>
              <div  onClick={()=>setMessage("Find a Phone")}    className="bg-white/70 border border-white/40 px-3 py-2 rounded-full text-xs hover:border-pink-400 hover:text-pink-600 transition"
              >
                
                 📱 Find a phoens
              </div>

                  <div  onClick={()=>setMessage("Best Deals")}    className="bg-white/70 border border-white/40 px-3 py-2 rounded-full text-xs hover:border-pink-400 hover:text-pink-600 transition"
              >
                
               💰 Best Deals
              </div>


              </div>

            </div>
 
            {/* Example User Message */}
            <div className="flex justify-end">

        

            </div>

            {/* Example Bot Response */}
            <div className="flex items-start gap-2">

         

            </div>

          </div>

          {/* Input Area */}
          <div className="bg-transparent border-t border-white/20 p-4">

            <div className="flex items-center gap-2 bg-white/40 rounded-2xl px-4 py-2">

              <input
                type="text"
                value={message}
                onKeyDown={(e)=>{if(e.key==="Enter") {
                  sendmessage()
                }}}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask PixelStore AI..."
                className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-500"
              />

              <button
              onClick={sendmessage}
                type="button"
                className="w-10 h-10 rounded-xl bg-gradient-to-r from-pink-600 to-red-500 text-white flex items-center justify-center hover:scale-105 transition"
              >
                ➤
              </button>

            </div>

            <p className="text-[10px] text-gray-400 text-center mt-2">
              PixelStore AI can make mistakes. Check important information.
            </p>

          </div>

        </div>

      </div>
    </>
  );
};

export default Chatbot;