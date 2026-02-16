import React from "react";
import "./hero.css";
import heroImage from "../assets/hero.png";

const Hero = () => {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-content">
        <h1>
    <span className="color-discover">Discover</span>{" "}
    <span className="color-your">Your</span>{" "}
    <span className="color-sparkle">Sparkle</span>
  </h1>
        <div className="hero-main">
    <p>Carry a piece of your heart everywhere with our handmade beaded bracelets & keychains.</p>

        <div className="hero-buttons">
          <button className="primary-btn">Shop Now</button>
        </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
