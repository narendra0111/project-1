// src/components/home/AboutSection.jsx
import React from "react";

const AboutSection = () => {
  return (
    <section className="section section--muted" id="about">
      <div className="section__two-column">
        <div>
          <h2>About us</h2>
          <p>
            We are a small, focused engineering team specialised in full stack
            web development. From landing pages to admin dashboards, we design
            and build experiences that are fast, secure, and easy to maintain.
          </p>
          <p>
            Our process starts with understanding your requirements, designing
            a minimal and effective UI, and implementing a robust backend
            with proper APIs and database design.
          </p>
        </div>
        <div className="about__highlights">
          <div className="about__item">
            <span className="about__number">5+</span>
            <span className="about__label">Domains</span>
          </div>
          <div className="about__item">
            <span className="about__number">20+</span>
            <span className="about__label">Projects Delivered</span>
          </div>
          <div className="about__item">
            <span className="about__number">99%</span>
            <span className="about__label">Client Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
