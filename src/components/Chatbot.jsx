import { useEffect, useRef, useState } from "react";
import "./Chatbot.css";

function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    const welcomeStarted = useRef(false);
    const timers = useRef([]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end"
        });
    }, [messages, isTyping]);

    useEffect(() => {
        if (!isOpen || welcomeStarted.current) return;

        welcomeStarted.current = true;
        setIsTyping(true);

        // First welcome message
        const firstTimer = setTimeout(() => {
            setMessages([
                {
                    id: 1,
                    text: "Hi there! 👋 Welcome to Replyo. how can I help you today?"
                }
            ]);

            setIsTyping(false);



            timers.current.push(secondTimer);
        }, 1300);

        timers.current.push(firstTimer);
    }, [isOpen]);

    // Clear timers when component unmounts
    useEffect(() => {
        return () => {
            timers.current.forEach(clearTimeout);
        };
    }, []);

    const handleSend = async () => {
        if (!input.trim() || isTyping) return;

        const userMessage = input.trim();

        setMessages((prev) => [
            ...prev,
            {
                id: Date.now(),
                text: userMessage,
                sender: "user"
            }
        ]);

        setInput("");
        setIsTyping(true);

        try {
            const response = await fetch("http://localhost:5000/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: userMessage,
                    history: messages.map(({ sender, text }) => ({
                        sender,
                        text
                    }))
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Something went wrong.");
            }

            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    text: data.reply,
                    sender: "bot"
                }
            ]);

        } catch (error) {
            console.error("Chatbot error:", error);

            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    text: "Sorry, I'm having trouble responding right now. Please try again.",
                    sender: "bot"
                }
            ]);

        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="chatbot-container">

            {isOpen && (
                <div className="chatbot-window">

                    {/* Header */}
                    <div className="chatbot-header">

                        <div className="chatbot-profile">
                            <div className="bot-avatar">✦</div>

                            <div>
                                <h3>Replyo Assistant</h3>
                                <div className="chatbot-status">
                                    <span className="online-badge">
                                        <span className="online-dot"></span>
                                        Online
                                    </span>
                                    <span className="status-text">Ready to help</span>
                                </div>
                            </div>
                        </div>

                        <button onClick={() => setIsOpen(false)}>
                            ×
                        </button>

                    </div>

                    {/* Messages */}
                    <div className="chatbot-messages">

                        {messages.map((message) => (
                            <div
                                className={`message-row ${message.sender === "user" ? "user-message-row" : "bot-message-row"}`}
                                key={message.id}
                            >
                                {message.sender !== "user" && (
                                    <div className="bot-avatar">✦</div>
                                )}

                                <div className={message.sender === "user" ? "user-message" : "bot-message"}>
                                    {message.text}
                                </div>
                            </div>
                        ))}

                        {/* Typing animation */}
                        {isTyping && (
                            <div className="bot-message-row">

                                <div className="bot-avatar">✦</div>

                                <div className="typing-indicator">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>

                            </div>
                        )}

                        <div ref={messagesEndRef}></div>

                    </div>

                    {/* Input */}
                    <div className="chatbot-input">
                        <input
                            type="text"
                            placeholder="Ask me anything..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        />

                        <button onClick={handleSend}>↑</button>
                    </div>

                </div>
            )}

            {/* Floating button */}
            <button
                className="chatbot-toggle"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{isOpen ? "×" : "✦"}</span>
            </button>

        </div>
    );
}

export default Chatbot;