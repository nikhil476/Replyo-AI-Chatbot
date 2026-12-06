import "./B2BSection.css";

function D2CSection() {
  return (
    <section className="product-section d2c-section" id="d2c">
      <div className="product-card">
        <h3>What Replyo brings to your store</h3>

        <div className="product-feature">
          <span>✦</span>
          <div>
            <h4>Product Discovery</h4>
            <p>Help shoppers find products that match their needs.</p>
          </div>
        </div>

        <div className="product-feature">
          <span>↗</span>
          <div>
            <h4>Order Assistance</h4>
            <p>Answer questions about orders, shipping, and delivery.</p>
          </div>
        </div>

        <div className="product-feature">
          <span>♡</span>
          <div>
            <h4>Product Recommendations</h4>
            <p>Guide customers towards the right products.</p>
          </div>
        </div>

        <div className="product-feature">
          <span>◷</span>
          <div>
            <h4>Always Available</h4>
            <p>Support shoppers even when your team is offline.</p>
          </div>
        </div>
      </div>

      <div className="product-content">
        <span className="section-badge">FOR D2C & GROWING BRANDS</span>

        <h2>
          Turn product questions into <span>confident purchases.</span>
        </h2>

        <p>
          Help shoppers discover products, understand what they're buying,
          and get quick answers about their orders — creating a smoother
          shopping experience from browsing to delivery.
        </p>

        <a className="product-cta" href="/contact">
          Create a better store experience <span>→</span>
        </a>
      </div>
    </section>
  );
}

export default D2CSection;