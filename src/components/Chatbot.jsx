import { useEffect, useRef, useState } from "react";
import "./Chatbot.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const WELCOME_MESSAGE = {
    id: "replyo-welcome",
    sender: "bot",
    isWelcome: true,
    text: "Hi! I'm the Replyo assistant. I can help you understand what Replyo does and explore whether it's right for your business. What would you like to know?"
};

const STARTER_PROMPTS = [
    "What does Replyo do?",
    "Can it help my business?",
    "How do I get started?"
];

const createMessageId = () => {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }

    return Date.now() + "-" + Math.random().toString(36).slice(2);
};

function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([WELCOME_MESSAGE]);
    const [isTyping, setIsTyping] = useState(false);
    const [input, setInput] = useState("");

    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const isSendingRef = useRef(false);

    useEffect(() => {
        if (!isOpen) return;

        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end"
        });
    }, [messages, isTyping, isOpen]);

    useEffect(() => {
        const openChatbot = () => setIsOpen(true);

        window.addEventListener("replyo:open-chat", openChatbot);

        return () => {
            window.removeEventListener("replyo:open-chat", openChatbot);
        };
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const focusTimer = setTimeout(() => inputRef.current?.focus(), 120);
        return () => clearTimeout(focusTimer);
    }, [isOpen]);

    const sendMessage = async (rawMessage, options = {}) => {
        const userMessage = String(rawMessage || "").trim();
        const retry = options.retry === true;

        if (!userMessage || isSendingRef.current) return;

        isSendingRef.current = true;

        // On retry, remove the error bubble and keep the original user message.
        const baseMessages = retry
            ? messages.filter((message) => !message.isError)
            : messages;

        const historyMessages = retry
            ? baseMessages.slice(0, -1)
            : baseMessages;

        const conversationHistory = historyMessages
            .filter((message) => !message.isWelcome && !message.isError)
            .slice(-12)
            .map(({ sender, text }) => ({ sender, text }));

        if (retry) {
            setMessages(baseMessages);
        } else {
            setMessages((previous) => [
                ...previous,
                {
                    id: createMessageId(),
                    text: userMessage,
                    sender: "user"
                }
            ]);
        }

        setInput("");
        setIsTyping(true);

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 45000);

        try {
            const response = await fetch(API_URL + "/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                signal: controller.signal,
                body: JSON.stringify({
                    message: userMessage,
                    history: conversationHistory
                })
            });

            const data = await response.json().catch(() => null);

            if (!response.ok) {
                throw new Error(data?.error || "The request could not be completed.");
            }

            const reply = typeof data?.reply === "string"
                ? data.reply.trim()
                : "";

            if (!reply) {
                throw new Error("The assistant returned an empty response.");
            }

            setMessages((previous) => [
                ...previous,
                {
                    id: createMessageId(),
                    text: reply,
                    sender: "bot"
                }
            ]);
        } catch (error) {
            console.error("Replyo chat error:", error);

            const errorText = error?.name === "AbortError"
                ? "That took a little longer than expected. Please try again."
                : "I couldn't connect just now. Please try again in a moment.";

            setMessages((previous) => [
                ...previous,
                {
                    id: createMessageId(),
                    text: errorText,
                    sender: "bot",
                    isError: true,
                    retryText: userMessage
                }
            ]);
        } finally {
            clearTimeout(timeoutId);
            isSendingRef.current = false;
            setIsTyping(false);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        sendMessage(input);
    };

    const handleClear = () => {
        if (isSendingRef.current) return;

        setMessages([WELCOME_MESSAGE]);
        setInput("");
        inputRef.current?.focus();
    };

    const hasUserMessages = messages.some((message) => message.sender === "user");

    return (
        <div className="chatbot-container">
            {isOpen && (
                <section
                    className="chatbot-window"
                    role="dialog"
                    aria-label="Chat with Replyo Assistant"
                    aria-modal="false"
                >
                    <div className="chatbot-header">
                        <div className="chatbot-profile">
                            <div className="bot-avatar chatbot-brand-avatar" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2.8 14.15 9.1 20.5 11.3 14.15 13.45 12 19.8 9.85 13.45 3.5 11.3 9.85 9.1 12 2.8Z" fill="currentColor" />
                                    <path d="m19 15.8.85 2.35 2.35.85-2.35.85L19 22.2l-.85-2.35-2.35-.85 2.35-.85L19 15.8Z" fill="currentColor" opacity=".72" />
                                </svg>
                            </div>

                            <div>
                                <h3>Replyo Assistant</h3>

                                <div className="chatbot-status">
                                    <span className="online-badge">
                                        <span className="online-dot"></span>
                                        AI assistant
                                    </span>

                                    <span className="status-text">
                                        {isTyping ? "Thinking..." : "Here to help"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="chatbot-header-actions">
                            <button
                                className="chatbot-clear"
                                type="button"
                                aria-label="Start a new conversation"
                                title="New conversation"
                                onClick={handleClear}
                                disabled={!hasUserMessages || isTyping}
                            >
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M4.5 7.5h15M9 7.5V5.8c0-.7.6-1.3 1.3-1.3h3.4c.7 0 1.3.6 1.3 1.3v1.7m2.8 0-.8 11.1c-.1.9-.8 1.6-1.7 1.6H8.7c-.9 0-1.6-.7-1.7-1.6L6.2 7.5m3.7 3.2v6m4.2-6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>

                            <button
                                className="chatbot-close"
                                type="button"
                                aria-label="Close chat"
                                onClick={() => setIsOpen(false)}
                            >
                                ×
                            </button>
                        </div>
                    </div>

                    <div className="chatbot-messages" role="log" aria-live="polite" aria-relevant="additions">
                        {messages.map((message, index) => (
                            <div key={message.id}>
                                <div
                                    className={
                                        "message-row " +
                                        (message.sender === "user"
                                            ? "user-message-row"
                                            : "bot-message-row")
                                    }
                                >
                                    {message.sender !== "user" && (
                                        <div className="bot-avatar message-avatar" aria-hidden="true">✦</div>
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

                                {message.isWelcome && messages.length === 1 && (
                                    <div className="chatbot-suggestions">
                                        {STARTER_PROMPTS.map((prompt) => (
                                            <button
                                                key={prompt}
                                                type="button"
                                                className="chatbot-suggestion"
                                                onClick={() => sendMessage(prompt)}
                                                disabled={isTyping}
                                            >
                                                {prompt}
                                                <span>↗</span>
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {message.isError && index === messages.length - 1 && (
                                    <div className="chatbot-retry-row">
                                        <button
                                            type="button"
                                            className="chatbot-retry"
                                            onClick={() => sendMessage(message.retryText, { retry: true })}
                                            disabled={isTyping}
                                        >
                                            <span>↻</span> Try again
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}

                        {isTyping && (
                            <div className="message-row bot-message-row">
                                <div className="bot-avatar message-avatar" aria-hidden="true">✦</div>
                                <div className="typing-indicator" aria-label="Replyo is typing">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef}></div>
                    </div>

                    <form className="chatbot-input" onSubmit={handleSubmit}>
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="Write your message..."
                            value={input}
                            maxLength={1500}
                            autoComplete="off"
                            onChange={(event) => setInput(event.target.value)}
                            aria-label="Type your message"
                        />

                        <button
                            type="submit"
                            disabled={!input.trim() || isTyping}
                            aria-label="Send message"
                        >
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M5 12h13M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </form>
                </section>
            )}

            <button
                className={"chatbot-toggle" + (isOpen ? " chatbot-toggle-open" : "")}
                type="button"
                data-tooltip={isOpen ? "Close chat" : "Chat with Replyo"}
                aria-label={isOpen ? "Close Replyo chat" : "Open Replyo chat"}
                aria-expanded={isOpen}
                onClick={() => setIsOpen((open) => !open)}
            >
                {isOpen ? (
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="m6.5 6.5 11 11m0-11-11 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M20 11.5a8 8 0 0 1-8 8 8.2 8.2 0 0 1-3.6-.83L4 20l1.33-4.03A8 8 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="8.5" cy="11.5" r="1" fill="currentColor" />
                        <circle cx="12" cy="11.5" r="1" fill="currentColor" />
                        <circle cx="15.5" cy="11.5" r="1" fill="currentColor" />
                    </svg>
                )}

                {!isOpen && (
                    <span className="chatbot-online-dot" aria-label="Online"></span>
                )}
            </button>
        </div>
    );
}

export default Chatbot;
