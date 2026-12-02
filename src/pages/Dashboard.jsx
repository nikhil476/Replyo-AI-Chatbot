import "./Dashboard.css";

function Dashboard() {
    const openChatbot = () => {
        window.dispatchEvent(new Event("replyo:open-chat"));
    };

    return (
        <main className="hero">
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

                <button className="hero-cta" onClick={openChatbot}>
                    Try the Chatbot <span>→</span>
                </button>
            </div>

            <div className="hero-preview">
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
                    <button type="button">↑</button>
                </div>
            </div>
        </main>
    );
}

export default Dashboard;