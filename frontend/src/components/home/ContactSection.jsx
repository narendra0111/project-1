// src/components/home/ContactSection.jsx
import React, { useState } from "react";
import { api } from "../../api/apiClient";

const ContactSection = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    city: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!form.fullName || !form.email || !form.mobile || !form.city) {
      setStatus({ type: "error", message: "Please fill all the fields." });
      return;
    }

    try {
      setLoading(true);
      await api.submitContactForm(form);
      setStatus({ type: "success", message: "Thank you! We will contact you soon." });
      setForm({ fullName: "", email: "", mobile: "", city: "" });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to submit the form.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="section__two-column contact">
        <div className="contact__info">
          <h2>Contact us</h2>
          <p>
            Share your project idea, internship requirement, or product vision. We’ll get
            back to you with a clear roadmap and timelines.
          </p>
          <ul className="contact__list">
            <li>• End-to-end full stack development</li>
            <li>• Landing pages & admin dashboards</li>
            <li>• API and database design</li>
          </ul>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              name="fullName"
              placeholder="Enter your full name"
              value={form.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="mobile">Mobile number</label>
            <input
              id="mobile"
              name="mobile"
              placeholder="Enter your mobile number"
              value={form.mobile}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="city">City</label>
            <input
              id="city"
              name="city"
              placeholder="Your city"
              value={form.city}
              onChange={handleChange}
            />
          </div>

          {status.message && (
            <p className={`form-status form-status--${status.type}`}>
              {status.message}
            </p>
          )}

          <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
