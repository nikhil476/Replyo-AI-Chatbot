import { useEffect, useRef, useState } from "react";
import "./Chatbot.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [input, setInput] = useState("");

    const messagesEndRef = useRef(null);
    const welcomeStarted = useRef(false);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end"
        });
    }, [messages, isTyping]);

    // Allow the hero CTA to open the chatbot.
    useEffect(() => {
        const openChatbot = () => setIsOpen(true);

        window.addEventListener("replyo:open-chat", openChatbot);

        return () => {
            window.removeEventListener("replyo:open-chat", openChatbot);
        };
    }, []);

    // Show welcome messages only once.
    useEffect(() => {
        if (!isOpen || welcomeStarted.current) return;

        welcomeStarted.current = true;
        setIsTyping(true);

        let completed = false;

        const timer = setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                {
                    id: 1,
                    text: "Hi there! 👋 How can I help you today?",
                    sender: "bot"
                }
            ]);

            setIsTyping(false);
            completed = true;
        }, 900);

        return () => {
            clearTimeout(timer);

            if (!completed) {
                welcomeStarted.current = false;
            }
        };
    }, [isOpen]);

    const handleSend = async () => {
        if (!input.trim() || isTyping) return;

        const userMessage = input.trim();

        const conversationHistory = messages.map(({ sender, text }) => ({
            sender,
            text
        }));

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
            const response = await fetch(`${API_URL}/api/chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: userMessage,
                    history: conversationHistory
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

                                    <span className="status-text">
                                        Ready to help
                                    </span>
                                </div>
                            </div>
                        </div>

                        <button
                            type="button"
                            aria-label="Close chat"
                            onClick={() => setIsOpen(false)}
                        >
                            ×
                        </button>
                    </div>

                    <div className="chatbot-messages" aria-live="polite">
                        {messages.map((message) => (
                            <div
                                className={`message-row ${message.sender === "user"
                                        ? "user-message-row"
                                        : "bot-message-row"
                                    }`}
                                key={message.id}
                            >
                                {message.sender !== "user" && (
                                    <div className="bot-avatar">✦</div>
                                )}

                                <div
                                    className={
                                        message.sender === "user"
                                            ? "user-message"
                                            : "bot-message"
                                    }
                                >
                                    {message.text}
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="message-row bot-message-row">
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

                    <div className="chatbot-input">
                        <input
                            type="text"
                            placeholder="Ask me anything..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) =>
                                e.key === "Enter" && handleSend()
                            }
                            aria-label="Type your message"
                        />

                        <button
                            type="button"
                            onClick={handleSend}
                            aria-label="Send message"
                        >
                            ↑
                        </button>
                    </div>
                </div>
            )}

            <button
                className="chatbot-toggle"
                type="button"
                aria-label={
                    isOpen ? "Close Replyo chat" : "Open Replyo chat"
                }
                aria-expanded={isOpen}
                onClick={() => setIsOpen((open) => !open)}
            >
                <span>{isOpen ? "×" : "✦"}</span>
            </button>
        </div>
    );
}

export default Chatbot;