import "./HowItWorks.css";

function HowItWorks() {
  const services = [
    {
      number: "01",
      title: "Custom Chatbot Development",
      description: "A chatbot built around your business, your customers, and your specific requirements."
    },
    {
      number: "02",
      title: "Business-Specific Knowledge",
      description: "Give your chatbot knowledge about your products, services, FAQs, and business information."
    },
    {
      number: "03",
      title: "Website Integration",
      description: "Integrate your chatbot directly into your existing website for a seamless experience."
    },
    {
      number: "04",
      title: "Customer Support Automation",
      description: "Automate repetitive enquiries and help customers get answers whenever they need them."
    }
  ];

  return (
    <section className="how-section" id="how-it-works">
      <div className="how-content">
        <div className="how-heading">
          <span className="section-badge">WHAT I OFFER</span>

          <h2>
            How can I help <span>your business?</span>
          </h2>

          <p>
            I build AI-powered chatbots tailored to your business,
            helping you support customers, answer questions, and
            create better website experiences.
          </p>

          <a href="/contact" className="how-cta">
            Let's Build Your Chatbot <span>→</span>
          </a>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;