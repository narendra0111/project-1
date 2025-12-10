// src/pages/HomePage.jsx
import React from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/home/HeroSection";
import WhyChooseSection from "../components/home/WhyChooseSection";
import AboutSection from "../components/home/AboutSection";
import ProjectsSection from "../components/home/ProjectsSection";
import ClientsSection from "../components/home/ClientsSection";
import ContactSection from "../components/home/ContactSection";

const HomePage = () => {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSection />
        <WhyChooseSection />
        <AboutSection />
        <ProjectsSection />
        <ClientsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
