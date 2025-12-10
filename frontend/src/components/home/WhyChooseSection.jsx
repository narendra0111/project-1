// src/components/home/WhyChooseSection.jsx
import React from "react";

const features = [
  {
    title: "Modern Tech Stack",
    description: "React, Node.js, and cloud-native architecture for scalable apps.",
  },
  {
    title: "Clean, Maintainable Code",
    description: "Industry-standard patterns with focus on readability and testing.",
  },
  {
    title: "Performance & UX Focused",
    description: "Fast load times, responsive layouts, and smooth user journeys.",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="section" id="why-choose">
      <div className="section__header">
        <h2>Why choose us</h2>
        <p>
          We combine engineering best practices with thoughtful design to build reliable
          and user-friendly products.
        </p>
      </div>
      <div className="grid grid--3">
        {features.map((feature) => (
          <div key={feature.title} className="card card--border">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseSection;
