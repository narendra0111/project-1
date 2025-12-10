// src/components/layout/Footer.jsx
import React, { useState } from "react";
import { api } from "../../api/apiClient";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!email.trim()) {
      setStatus({ type: "error", message: "Please enter an email address." });
      return;
    }

    try {
      setLoading(true);
      await api.subscribeNewsletter(email.trim());
      setStatus({ type: "success", message: "Subscribed successfully!" });
      setEmail("");
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Subscription failed." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="footer" id="footer">
      <div className="footer__inner">
        <div className="footer__left">
          <h3>Stay updated with our latest projects</h3>
          <p>Subscribe to our newsletter for insights, updates, and more.</p>
        </div>
        <form className="footer__form" onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Subscribing..." : "Subscribe"}
          </button>
          {status.message && (
            <p className={`footer__status footer__status--${status.type}`}>
              {status.message}
            </p>
          )}
        </form>
      </div>
      <div className="footer__bottom">
      </div>
    </footer>
  );
};

export default Footer;
