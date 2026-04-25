import React from "react";
import { Cloud } from "lucide-react";

function ChatWidget({ isOpen, setIsOpen }) {
  // Only show the cloud if the chat is closed (optional logic)
  if (isOpen) return null;

  return (
    <button
      onClick={() => setIsOpen(true)}
      className="btn shadow-lg d-flex align-items-center justify-content-center position-fixed"
      style={{
        bottom: "24px",
        right: "24px",
        width: "60px",
        height: "60px",
        borderRadius: "50%", // Makes it a perfect circle
        backgroundColor: "#675ee0", // Your signature purple
        color: "white",
        zIndex: 1050, // Ensures it stays above everything else
        border: "none",
        transition: "transform 0.2s ease"
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <Cloud size={30} fill="currentColor" />
    </button>
  );
}

export default ChatWidget;