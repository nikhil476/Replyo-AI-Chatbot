import "./Contact.css";

function Contact() {
  return (
    <section className="contact-page">
      <div className="contact-content">
        <span className="section-badge">LET'S WORK TOGETHER</span>

        <h1>
          Your business.
          <br />
          Your chatbot.
          <br />
          <span>Built your way.</span>
        </h1>

        <p>
          Tell me a little about your business and what you'd like your
          chatbot to do. Let's build something that fits your needs.
        </p>
      </div>

      <div className="contact-form-container">
        <h2>Let's get started.</h2>
        <p>Share your project details below.</p>

        <form className="contact-form">
          <div className="form-row">
            <input type="text" placeholder="Your name" />
            <input type="email" placeholder="Email address" />
          </div>

          <input type="text" placeholder="Business name" />
          <input type="url" placeholder="Website URL (optional)" />

          <textarea
            placeholder="Tell me about your business and what you'd like your chatbot to do..."
            rows="5"
          />

          <button type="submit">
            Send Enquiry <span>→</span>
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;