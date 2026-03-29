import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero">

      {/* 🔹 Breadcrumb */}
      <div className="breadcrumb">
        <span>HOME</span>
        <span className="separator">|</span>
        <span className="active">SHOP</span>
      </div>

      {/* 🔹 Title */}
      <h1>DISCOVER OUR PRODUCTS</h1>

      {/* 🔹 Description */}
      <p>
        Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
        scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
      </p>

    </div>
  );
};

export default Hero;