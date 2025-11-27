// src/components/sections/HeroSection.jsx
import React from "react";
import { Link } from "react-router-dom";

const HeroImage = "/ai-generated-1.png";

const HeroSection = () => {
    return (
        <section 
      className="hero-section" 
      style={{ backgroundImage: `url(${HeroImage})` }}
    >
      <div className="hero-content">
        <h1>BUILDING TOMORROW, TODAY</h1>
        <p>Trusted construction solutions for a stronger future.</p>
        
        {/* The button links to the Contact Us page */}
        <Link to="/contact" className="hero-button">
          GET IN TOUCH
        </Link>
      </div>
    </section>
    );
};

export default HeroSection