import React, { useState, useRef, useEffect } from "react";
import { sendMessageToAI } from "./services/aiService";
import { botFlows } from "./data/botResponses";
import ChatHeader from "./components/ChatHeader";
import ChatBody from "./components/ChatBody";
import ChatInput from "./components/ChatInput";
import ChatWidget from "./components/ChatWidget"; 

function App() {
  const [messages, setMessages] = useState([]); 
  const [isOpen, setIsOpen] = useState(false); 
  const [isDark, setIsDark] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [flowStep, setFlowStep] = useState("start");

  const mainRef = useRef(null);

  // Initial Greeting Effect
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setIsTyping(true);
      const timer = setTimeout(() => {
        setIsTyping(false);
        setMessages([
          {
            from: "ai",
            text: botFlows.start.text,
            buttons: botFlows.start.buttons,
            step: "start"
          }
        ]);
      }, 1500); 
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages.length]);

  // Auto-scroll logic
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({
        top: mainRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = input;
    setMessages(prev => [...prev, { from: "user", text: userMessage }]);
    setInput("");
    setIsTyping(true);

    try {
      const reply = await sendMessageToAI(userMessage);
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, { from: "ai", text: reply }]);
      }, 3000);
    } catch {
      setIsTyping(false);
      setMessages(prev => [
        ...prev,
        { from: "ai", text: "I'm having a little trouble. Let's try again 💜" }
      ]);
    }
  };

  const handleQuickReply = (item) => {
    setMessages(prev => [...prev, { from: "user", text: item.title }]);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const nextFlow = botFlows[item.next];
      if (!nextFlow) return;
      setFlowStep(item.next);
      setMessages(prev => [
        ...prev,
        {
          from: "ai",
          text: nextFlow.text,
          buttons: nextFlow.buttons,
          step: item.next
        }
      ]);
    }, 1200);
  };

  return (
    <div className={isDark ? "dark" : ""} style={{ fontFamily: "serif" }}>
      
      {/* 1. The Cloud Trigger Button */}
      <ChatWidget isOpen={isOpen} setIsOpen={setIsOpen} />

      {/* 2. Responsive Chat Window */}
      {isOpen && (
        <div 
          className="position-fixed d-flex flex-column shadow-lg chat-window-responsive"
          style={{
            zIndex: 1060,
            backgroundColor: isDark ? "#505770" : "#E0E7FF",
            transition: "all 0.3s ease-in-out",
            overflow: "hidden"
          }}
        >
          {/* HEADER: flex-shrink-0 keeps it from squashing */}
          <div className="shrink-0">
            <ChatHeader
              isDark={isDark}
              setIsDark={setIsDark}
              setIsOpen={setIsOpen} 
            />
          </div>

          {/* BODY: flex-grow-1 takes all space, overflow-y-auto enables scrolling */}
          <div 
            className="grow overflow-y-auto" 
            style={{ minHeight: 0, display: 'flex', flexDirection: 'column' }}
          >
            <ChatBody
              messages={messages}
              isTyping={isTyping}
              flowStep={flowStep}
              mainRef={mainRef}
              handleQuickReply={handleQuickReply}
            />
          </div>

          {/* INPUT: Fixed at the bottom */}
          <div className="shrink-0">
            <ChatInput
              input={input}
              setInput={setInput}
              handleSend={handleSend}
            />
          </div>
        </div>
      )}

      {/* 3. Global CSS for Responsiveness */}
      <style>{`
        /* Computer Design */
        .chat-window-responsive {
          bottom: 60px;
          right: 24px;
          width: 430px;
          height: 570px;
          border-radius: 2rem;
        }

        /* Mobile Design (Small Phones) */
        @media (max-width: 576px) {
          .chat-window-responsive {
            bottom: 0 !important;
            right: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            border-radius: 0 !important;
          }
          
          /* Adjusting padding for mobile thumbs */
          .px-4 { padding-left: 1rem !important; padding-right: 1rem !important; }
        }
      `}</style>
    </div>
  );
}

export default App;