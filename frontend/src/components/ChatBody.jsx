import React from "react";
import { Bot, User } from "lucide-react";
import QuickOptions from "../QuickOptions";

function ChatBody({ messages, isTyping, flowStep, mainRef, handleQuickReply }) {
  return (
    <main
      ref={mainRef}
      /* 1. flex-grow-1: Takes up all available middle space.
         2. overflow-y-auto: Allows only this section to scroll.
         3. w-100: Ensures it fills the width.
      */
      className="grow overflow-y-auto w-100 px-4 py-4"
      style={{ 
        minHeight: "0", // Critical for Chrome/Safari flex scrolling
        scrollbarWidth: "thin", // Makes scrollbar less "ugly" on Firefox
      }}
    >
      <div className="container-fluid p-0">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`d-flex mb-4 ${msg.from === "user" ? "flex-row-reverse" : ""}`}
          >
            {/* Avatar Icon */}
            <div 
              className="d-flex align-items-center justify-content-center shrink-0"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "12px",
                backgroundColor: msg.from === "ai" ? "#626367" : "#f78ca2",
                marginLeft: msg.from === "user" ? "12px" : "0",
                marginRight: msg.from === "ai" ? "12px" : "0"
              }}
            >
              {msg.from === "ai" 
                ? <Bot size={18} color="white" /> 
                : <User size={18} color="white" />
              }
            </div>

            {/* Message Bubble */}
            <div style={{ maxWidth: "80%" }}>
              <div 
                className="p-3 shadow-sm border-0"
                style={{ 
                  borderRadius: "20px",
                  backgroundColor: msg.from === "ai" ? "#ffffff" : "#675ee0", 
                  color: msg.from === "ai" ? "#000000" : "#ffffff",
                  /* Prevents long words from breaking the bubble layout */
                  wordBreak: "break-word" 
                }}
              >
                {msg.text}
              </div>

              {/* Quick Options Buttons */}
              {msg.from === "ai" && msg.buttons && msg.step === flowStep && (
                <div className="d-flex flex-wrap gap-2 mt-2">
                  <QuickOptions
                    options={msg.buttons} 
                    onSelect={(item) => handleQuickReply(item)}
                  />
                </div>
              )}
            </div>
          </div>
        ))}

        {/* 💜 THE REAL TYPING DOTS 💜 */}
          {isTyping && (
            <div className="d-flex align-items-center gap-2 mb-4">
        {/* Bot Avatar Icon */}
          <div 
              className="d-flex align-items-center justify-content-center shrink-0"
         style={{ 
         width: "36px", 
         height: "36px", 
         borderRadius: "12px", 
         backgroundColor: "#626367" 
         }}
          >
        <Bot size={18} color="white" />
         </div>

         {/* The Three Dots Bubble */}
       <div 
       className="p-3 bg-white shadow-sm d-flex align-items-center justify-content-center gap-1" 
       style={{ borderRadius: "20px", minWidth: "55px", height: "40px" }}
     >
           <div className="typing-dot"></div>
           <div className="typing-dot"></div>
           <div className="typing-dot"></div>
         </div>
        </div>
       )}

    {/* Keep your style tag and add these specific dot animations */}
    <style>{`
      .typing-dot {
      width: 6px;
      height: 6px;
      background-color: #675ee0; /* Matches your purple theme */
      border-radius: 50%;
      animation: typing-bounce 1.4s infinite ease-in-out both;
      }

    .typing-dot:nth-child(1) { animation-delay: -0.32s; }
    .typing-dot:nth-child(2) { animation-delay: -0.16s; }

      @keyframes typing-bounce {
      0%, 80%, 100% { transform: scale(0); }
      40% { transform: scale(1.0); }
    }
    `}</style>
        </div>

      <style>{`
        /* Custom scrollbar to make it look cleaner */
        main::-webkit-scrollbar {
          width: 5px;
        }
        main::-webkit-scrollbar-track {
          background: transparent;
        }
        main::-webkit-scrollbar-thumb {
          background: rgba(103, 94, 224, 0.2);
          border-radius: 10px;
        }
        
        .btn-quick-reply {
          background-color: #675ee0 !important;
          color: white !important;
          border: 1px solid #675ee0 !important;
          border-radius: 12px;
          padding: 6px 16px;
          font-size: 0.875rem;
          transition: all 0.3s ease;
        }
        .btn-quick-reply:hover {
          background-color: white !important;
          color: #675ee0 !important;
        }
      `}</style>


      
    </main>
  );
}

export default ChatBody;