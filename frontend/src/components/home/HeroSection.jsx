// src/components/home/HeroSection.jsx
import React from "react";

const HeroSection = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero__content">
        <p className="hero__badge">Full Stack Solutions for Modern Businesses</p>
        <h1>Build, launch, and scale your digital products with confidence.</h1>
        <p className="hero__subtitle">
          We craft high-quality web experiences with clean architecture,
          scalable backends, and delightful user interfaces.
        </p>
        <div className="hero__actions">
          <a href="#projects" className="btn btn--primary">
            View Projects
          </a>
          <a href="#contact" className="btn btn--ghost">
            Talk to us
          </a>
        </div>
      </div>
      <div className="hero__visual">
        <div className="hero__card hero__card--primary">
          <span>20+ Projects</span>
          <p>Delivered with performance-first approach.</p>
        </div>
        <div className="hero__card hero__card--secondary">
          <span>Happy Clients</span>
          <p>Trusted by teams and startups.</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
