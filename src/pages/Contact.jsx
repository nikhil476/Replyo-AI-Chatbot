import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setStatus("");

    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xoedgnek", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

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

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              autoComplete="name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email address"
              autoComplete="email"
              required
            />
          </div>

          <input
            type="text"
            name="business"
            placeholder="Business name"
          />

          <input
            type="url"
            name="website"
            placeholder="Website URL (optional)"
          />

          <textarea
            name="message"
            placeholder="Tell me about your business and what you'd like your chatbot to do..."
            rows="5"
            required
          />

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Enquiry"} <span>→</span>
          </button>

          {status === "success" && (
            <p className="form-success">
              Thanks for reaching out! I'll get back to you soon.
            </p>
          )}

          {status === "error" && (
            <p className="form-error">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;