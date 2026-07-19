import React, { useState, useRef, useEffect } from "react";
import { FaRobot, FaPaperPlane, FaTimes } from "react-icons/fa";
import { TbMessageChatbot } from "react-icons/tb";

const AIChatBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! Welcome to ZeeCare Medical Institute. I am your AI Health Assistant. How can I help you today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Suggestions for quick interaction
  const suggestions = [
    "How to book an appointment?",
    "What are your operating hours?",
    "Which departments do you have?",
    "Give me some general health tips",
  ];

  // Auto-scroll to the bottom of the chat list
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Handle messages selection & sending
  const handleSend = (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    // Add user message
    const userMessage = {
      sender: "user",
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInput("");

    // Simulate AI response with typing delay
    setIsTyping(true);
    setTimeout(() => {
      const responseText = generateAIResponse(text);
      simulateStreamingResponse(responseText);
    }, 1000);
  };

  // Simulate streaming output word-by-word
  const simulateStreamingResponse = (fullText) => {
    setIsTyping(false);
    const aiMessagePlaceholder = {
      sender: "ai",
      text: "",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, aiMessagePlaceholder]);

    const words = fullText.split(" ");
    let currentWordIndex = 0;
    let currentText = "";

    const interval = setInterval(() => {
      if (currentWordIndex < words.length) {
        currentText += (currentWordIndex === 0 ? "" : " ") + words[currentWordIndex];
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...updated[updated.length - 1],
            text: currentText,
          };
          return updated;
        });
        currentWordIndex++;
      } else {
        clearInterval(interval);
      }
    }, 60); // fast typing speed
  };

  // Rule-based NLP match for chatbot responses
  const generateAIResponse = (query) => {
    const lowerQuery = query.toLowerCase();

    if (
      lowerQuery.includes("hello") ||
      lowerQuery.includes("hi") ||
      lowerQuery.includes("hey") ||
      lowerQuery.includes("greetings")
    ) {
      return "Hi there! I hope you are having a wonderful day. How can I assist you with your health or appointment queries today?";
    }

    if (
      lowerQuery.includes("appointment") ||
      lowerQuery.includes("book") ||
      lowerQuery.includes("schedule") ||
      lowerQuery.includes("visit")
    ) {
      return "Booking an appointment is easy! Please navigate to our 'Appointment' page using the menu at the top. Choose your department, select your doctor, fill out the basic patient details, and click 'Get Appointment'. We will verify the request and notify you!";
    }

    if (
      lowerQuery.includes("hours") ||
      lowerQuery.includes("timing") ||
      lowerQuery.includes("open") ||
      lowerQuery.includes("saturday") ||
      lowerQuery.includes("time") ||
      lowerQuery.includes("close")
    ) {
      return "ZeeCare Medical Institute's hours are:\n• Monday to Thursday: 9:00 AM - 11:00 PM\n• Friday: 3:00 PM - 9:00 PM\n• Saturday: 9:00 AM - 3:00 PM\n• Sunday: Closed\n\nPlease plan your visits and bookings within these hours.";
    }

    if (
      lowerQuery.includes("contact") ||
      lowerQuery.includes("phone") ||
      lowerQuery.includes("email") ||
      lowerQuery.includes("support") ||
      lowerQuery.includes("location") ||
      lowerQuery.includes("address") ||
      lowerQuery.includes("number")
    ) {
      return "You can get in touch with us here:\n📞 Phone: 999-999-9999\n✉️ Email: zeelab@gmail.com\n📍 Location: Toronto, Canada.\nFeel free to write to us or call for immediate assistance!";
    }

    if (
      lowerQuery.includes("departments") ||
      lowerQuery.includes("specialties") ||
      lowerQuery.includes("pediatrics") ||
      lowerQuery.includes("cardiology") ||
      lowerQuery.includes("neurology") ||
      lowerQuery.includes("oncology")
    ) {
      return "We have specialized departments to cater to your needs:\n• Pediatrics 👶\n• Orthopedics 🦴\n• Cardiology 🫀\n• Neurology 🧠\n• Oncology 🎗️\n• Radiology 🧪\n• Physical Therapy 🩹\n• Dermatology 🧴\n• ENT 👃\nYou can consult any of these departments directly through our appointment portal.";
    }

    if (
      lowerQuery.includes("doctor") ||
      lowerQuery.includes("doctors") ||
      lowerQuery.includes("physician")
    ) {
      return "ZeeCare has registered, world-class medical doctors for every department. To see our active doctors, click 'Appointment' on the top navbar, select a department, and the doctor list will immediately load specialized physicians for you to pick.";
    }

    if (
      lowerQuery.includes("tips") ||
      lowerQuery.includes("health") ||
      lowerQuery.includes("lifestyle") ||
      lowerQuery.includes("healthy") ||
      lowerQuery.includes("exercise") ||
      lowerQuery.includes("water")
    ) {
      return "Here is a quick wellness tip:\n1. Drink 8-10 glasses of water daily.\n2. Incorporate 30 minutes of aerobic exercise or brisk walking.\n3. Make sure to get 7-8 hours of sleep for proper cell recovery.\n4. Minimize sugar intake and eat colorful vegetables.\nSmall changes build great habits!";
    }

    if (
      lowerQuery.includes("cough") ||
      lowerQuery.includes("fever") ||
      lowerQuery.includes("cold") ||
      lowerQuery.includes("pain") ||
      lowerQuery.includes("headache") ||
      lowerQuery.includes("sick") ||
      lowerQuery.includes("stomach")
    ) {
      return "I'm sorry to hear that you are not feeling well! If it's a mild issue like a minor cold or temporary headache, stay well-rested, drink warm fluids, and monitor your vitals. \n\n⚠️ Disclaimer: I am an AI assistant and cannot provide official medical diagnoses. If your symptoms worsen or persist, please seek professional care or book an appointment with our specialist immediately.";
    }

    // Default response
    return "Thank you for reaching out! I'm trained to help you with booking guidance, department details, operating schedules, and basic wellness advice. For medical concerns, please register or log in, then book an appointment with our certified doctors.";
  };

  return (
    <>
      {/* Styles Injection */}
      <style>{`
        /* Float Button styles */
        .ai-chat-toggle {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #9083d5, #7f70cd);
          color: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(144, 131, 213, 0.4);
          z-index: 9999;
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
        }
        .ai-chat-toggle:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 20px rgba(144, 131, 213, 0.6);
        }
        .ai-chat-toggle:active {
          transform: scale(0.95);
        }
        .online-badge {
          position: absolute;
          top: 0;
          right: 0;
          width: 14px;
          height: 14px;
          background-color: #2ecc71;
          border: 2px solid white;
          border-radius: 50%;
          animation: pulse-green 2s infinite;
        }

        @keyframes pulse-green {
          0% {
            box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.7);
          }
          70% {
            box-shadow: 0 0 0 8px rgba(46, 204, 113, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(46, 204, 113, 0);
          }
        }

        /* Chat window panel */
        .ai-chat-window {
          position: fixed;
          bottom: 105px;
          right: 30px;
          width: 380px;
          height: 520px;
          max-width: calc(100vw - 60px);
          max-height: calc(100vh - 150px);
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.4);
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.15);
          display: flex;
          flex-direction: column;
          z-index: 9999;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
          transform-origin: bottom right;
          opacity: 0;
          transform: scale(0.8) translateY(20px);
          pointer-events: none;
        }
        .ai-chat-window.open {
          opacity: 1;
          transform: scale(1) translateY(0);
          pointer-events: auto;
        }

        /* Header design */
        .ai-chat-header {
          padding: 16px 20px;
          background: linear-gradient(135deg, #9083d5, #7f70cd);
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .header-info {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .bot-avatar {
          width: 38px;
          height: 38px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }
        .bot-details h4 {
          font-size: 15px;
          font-weight: 700;
          margin: 0;
          color: white;
        }
        .bot-status {
          font-size: 11px;
          display: flex;
          align-items: center;
          gap: 5px;
          opacity: 0.85;
        }
        .status-dot {
          width: 6px;
          height: 6px;
          background-color: #2ecc71;
          border-radius: 50%;
        }
        .close-chat-btn {
          background: none;
          border: none;
          color: white;
          opacity: 0.8;
          cursor: pointer;
          font-size: 16px;
          transition: opacity 0.2s;
          display: flex;
          align-items: center;
          padding: 4px;
        }
        .close-chat-btn:hover {
          opacity: 1;
        }

        /* Message body styling */
        .ai-chat-messages {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .ai-chat-messages::-webkit-scrollbar {
          width: 6px;
        }
        .ai-chat-messages::-webkit-scrollbar-track {
          background: transparent;
        }
        .ai-chat-messages::-webkit-scrollbar-thumb {
          background: rgba(144, 131, 213, 0.3);
          border-radius: 4px;
        }
        .ai-chat-messages::-webkit-scrollbar-thumb:hover {
          background: rgba(144, 131, 213, 0.5);
        }

        .chat-bubble-container {
          display: flex;
          flex-direction: column;
          max-width: 80%;
        }
        .chat-bubble-container.user {
          align-self: flex-end;
          align-items: flex-end;
        }
        .chat-bubble-container.ai {
          align-self: flex-start;
          align-items: flex-start;
        }

        .chat-bubble {
          padding: 12px 16px;
          border-radius: 16px;
          font-size: 14px;
          line-height: 1.5;
          word-wrap: break-word;
          white-space: pre-wrap;
          font-weight: 500;
        }
        .chat-bubble-container.user .chat-bubble {
          background: #9083d5;
          color: white;
          border-bottom-right-radius: 0px;
          box-shadow: 0 4px 10px rgba(144, 131, 213, 0.15);
        }
        .chat-bubble-container.ai .chat-bubble {
          background: rgba(0, 0, 0, 0.05);
          color: #333;
          border-bottom-left-radius: 0px;
        }
        .bubble-time {
          font-size: 10px;
          color: #888;
          margin-top: 4px;
          padding: 0 4px;
        }

        /* Chips for suggestions */
        .suggestions-container {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 10px;
          margin-bottom: 5px;
          width: 100%;
        }
        .suggestion-chip {
          background: rgba(144, 131, 213, 0.08);
          border: 1px solid rgba(144, 131, 213, 0.2);
          color: #7f70cd;
          padding: 8px 12px;
          border-radius: 12px;
          font-size: 13px;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s ease;
          font-weight: 600;
        }
        .suggestion-chip:hover {
          background: #9083d5;
          color: white;
          border-color: #9083d5;
          transform: translateY(-1px);
        }

        /* Typing indicator dots */
        .typing-indicator {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 12px 16px;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 16px;
          border-bottom-left-radius: 0px;
          align-self: flex-start;
        }
        .typing-dot {
          width: 6px;
          height: 6px;
          background: #888;
          border-radius: 50%;
          animation: wave 1.3s linear infinite;
        }
        .typing-dot:nth-child(2) {
          animation-delay: -1.1s;
        }
        .typing-dot:nth-child(3) {
          animation-delay: -0.9s;
        }

        @keyframes wave {
          0%, 60%, 100% {
            transform: translateY(0);
          }
          30% {
            transform: translateY(-4px);
          }
        }

        /* Footer input box design */
        .ai-chat-footer {
          padding: 15px 20px;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
          background: white;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ai-chat-input {
          flex: 1;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 24px;
          padding: 10px 16px;
          font-size: 14px;
          outline: none;
          transition: border 0.2s;
          color: #333;
          background: #f8f9fa;
        }
        .ai-chat-input:focus {
          border-color: #9083d5;
          background: white;
        }
        .ai-chat-send {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #9083d5;
          color: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, transform 0.2s;
        }
        .ai-chat-send:hover {
          background: #7f70cd;
          transform: scale(1.05);
        }
        .ai-chat-send:active {
          transform: scale(0.95);
        }
      `}</style>

      {/* Floating Toggle Button */}
      <button className="ai-chat-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle AI Assistance">
        <TbMessageChatbot style={{ fontSize: "28px" }} />
        <span className="online-badge"></span>
      </button>

      {/* Chat Window Panel */}
      <div className={`ai-chat-window ${isOpen ? "open" : ""}`}>
        {/* Header */}
        <div className="ai-chat-header">
          <div className="header-info">
            <div className="bot-avatar">
              <FaRobot />
            </div>
            <div className="bot-details">
              <h4>ZeeCare AI Assistant</h4>
              <div className="bot-status">
                <span className="status-dot"></span>
                <span>Online & Ready</span>
              </div>
            </div>
          </div>
          <button className="close-chat-btn" onClick={() => setIsOpen(false)} aria-label="Close Chat">
            <FaTimes />
          </button>
        </div>

        {/* Messages List Area */}
        <div className="ai-chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`chat-bubble-container ${msg.sender}`}>
              {msg.text && (
                <div className="chat-bubble">
                  {msg.text}
                </div>
              )}
              {msg.text && <span className="bubble-time">{msg.time}</span>}
            </div>
          ))}

          {isTyping && (
            <div className="typing-indicator">
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
            </div>
          )}

          {/* Prompt chips suggestions if it is the first AI greeting message */}
          {messages.length === 1 && !isTyping && (
            <div className="suggestions-container">
              {suggestions.map((sug, idx) => (
                <button key={idx} className="suggestion-chip" onClick={() => handleSend(sug)}>
                  {sug}
                </button>
              ))}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input box Footer */}
        <div className="ai-chat-footer">
          <input
            type="text"
            className="ai-chat-input"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
          />
          <button className="ai-chat-send" onClick={() => handleSend()} aria-label="Send message">
            <FaPaperPlane style={{ fontSize: "14px" }} />
          </button>
        </div>
      </div>
    </>
  );
};

export default AIChatBox;
