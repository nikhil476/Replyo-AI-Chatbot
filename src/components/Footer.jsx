import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="logo">Replyo<span>.</span></div>
          <p>
            Smarter conversations.
            <br />
            Happier customers.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Explore</h4>
            <a href="#b2b">For Businesses</a>
            <a href="#d2c">For D2C Brands</a>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
          </div>

          <div>
            <h4>Get in touch</h4>
            <a href="mailto:hello@replyo.ai">Contact us</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Replyo. All rights reserved.</p>
        <span>Built for better conversations.</span>
      </div>
    </footer>
  );
}

export default Footer;