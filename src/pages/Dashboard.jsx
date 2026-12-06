import "./Dashboard.css";

function Dashboard() {
    const openChatbot = () => {
        window.dispatchEvent(new Event("replyo:open-chat"));
    };

    return (
        <main className="hero" id="product">
            <div className="hero-content">
                <span className="hero-badge">
                    ✦ AI-powered customer support
                </span>

                <h1>
                    Customer support,
                    <br />
                    <span>without the wait.</span>
                </h1>

                <p>
                    Let AI handle customer questions, resolve issues,
                    and keep your customers happy — around the clock.
                </p>

                <div className="hero-actions">
                    <button className="hero-cta" onClick={openChatbot}>
                        Try the Chatbot <span>→</span>
                    </button>
                    <a className="hero-secondary" href="#features">
                        Explore features <span>↓</span>
                    </a>
                </div>

                <div className="hero-highlights" aria-label="Replyo benefits">
                    <span><i>✓</i> Always-on support</span>
                    <span><i>✓</i> Business-specific answers</span>
                    <span><i>✓</i> Human handoff when needed</span>
                </div>
            </div>

            <div className="hero-preview" aria-label="Preview of a Replyo customer support conversation">
                <div className="preview-header">
                    <div className="preview-logo">R</div>
                    <div>
                        <h3>Replyo Assistant</h3>
                        <span>● Online</span>
                    </div>
                </div>

                <div className="preview-body">
                    <div className="bot-message">
                        Hi there! 👋 How can I help you today?
                    </div>

                    <div className="user-message">
                        I need help with my order.
                    </div>

                    <div className="bot-message">
                        Of course! I'd be happy to help. Could you share your order ID?
                    </div>
                </div>

                <div className="preview-input">
                    <span>Type your message...</span>
                    <button type="button" aria-label="Send message preview">↑</button>
                </div>
            </div>
        </main>
    );
}

export default Dashboard;