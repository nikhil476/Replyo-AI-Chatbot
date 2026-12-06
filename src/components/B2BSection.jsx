import "./B2BSection.css";

function B2BSection() {
  return (
    <section className="product-section b2b-section" id="b2b">
      <div className="product-content">
        <span className="section-badge">FOR B2B & SERVICE BUSINESSES</span>

        <h2>
          Turn every customer conversation into an <span>opportunity.</span>
        </h2>

        <p>
          Never miss a potential customer because your team is busy or offline.
          Replyo handles enquiries, answers questions, and helps you capture
          valuable leads automatically.
        </p>

        <a className="product-cta" href="/contact">
          Discuss your use case <span>→</span>
        </a>
      </div>

      <div className="product-card">
        <h3>How Replyo helps your business</h3>

        <div className="product-feature">
          <span>✦</span>
          <div>
            <h4>Instant Enquiry Handling</h4>
            <p>Respond to customer questions around the clock.</p>
          </div>
        </div>

        <div className="product-feature">
          <span>↗</span>
          <div>
            <h4>Lead Capture</h4>
            <p>Collect customer details and identify potential leads.</p>
          </div>
        </div>

        <div className="product-feature">
          <span>◷</span>
          <div>
            <h4>24/7 Availability</h4>
            <p>Keep your business accessible even outside working hours.</p>
          </div>
        </div>

        <div className="product-feature">
          <span>◎</span>
          <div>
            <h4>Less Repetitive Work</h4>
            <p>Automate common enquiries so your team can focus on important tasks.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default B2BSection;