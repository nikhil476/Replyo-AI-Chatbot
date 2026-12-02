import "./FeaturesSection.css";

function FeaturesSection() {
  const features = [
    {
      icon: "✦",
      title: "AI-Powered Replies",
      description: "Give customers instant, natural responses without making them wait."
    },
    {
      icon: "◷",
      title: "24/7 Availability",
      description: "Keep your customer support running even when your team is offline."
    },
    {
      icon: "◎",
      title: "Business Knowledge",
      description: "Answer questions using your business information, products and services."
    },
    {
      icon: "↗",
      title: "Lead Capture",
      description: "Identify potential customers and collect valuable enquiries automatically."
    },
    {
      icon: "↻",
      title: "Order Assistance",
      description: "Help customers with common order, shipping and delivery questions."
    },
    {
      icon: "⇄",
      title: "Human Handoff",
      description: "Let customers connect with your support team whenever human help is needed."
    }
  ];

  return (
    <section className="features-section" id="features">
      <div className="features-heading">
        <span className="section-badge">WHAT REPLYO CAN DO</span>
        <h2>
          Everything you need for <span>better conversations.</span>
        </h2>
        <p>
          Powerful tools to automate support, assist customers
          and help your business grow.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturesSection;