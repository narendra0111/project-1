// src/components/layout/Navbar.jsx
import React from "react";

const Navbar = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="navbar">
      <div className="navbar__brand">Company Name</div>
      <nav className="navbar__links">
        <button onClick={() => scrollToSection("hero")}>Home</button>
        <button onClick={() => scrollToSection("why-choose")}>Why Us</button>
        <button onClick={() => scrollToSection("about")}>About</button>
        <button onClick={() => scrollToSection("projects")}>Projects</button>
        <button onClick={() => scrollToSection("clients")}>Clients</button>
        <button onClick={() => scrollToSection("contact")}>Contact</button>
        <button onClick={() => window.location.assign("/admin")}>Admin</button>
      </nav>
    </header>
  );
};

export default Navbar;
