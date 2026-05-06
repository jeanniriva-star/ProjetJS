import React from "react";
import { siteData } from "../data/siteData";
import "./Hero.css";

function Hero() {
  return (
    <section id="hero" className="hero-section d-flex align-items-center">
      <div className="container text-center">
        <h1 className="hero-name display-2 fw-bold mb-3">
          <span className="text-highlight">{siteData.identity.name}</span>
        </h1>

        <p className="hero-tagline lead fs-3">
          <span className="typewriter">{siteData.identity.role}</span>
        </p>

        <div className="hero-cta mt-4">
          <a href="#projects" className="btn btn-lg btn-hero">
            Voir mes projets
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
