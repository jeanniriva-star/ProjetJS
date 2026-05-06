import React from "react";
import { siteData } from "../data/siteData";

function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <h2 className="mb-4 text-center text-dark">À propos de moi</h2>
        <p className="text-dark lead text-center">{siteData.bio}</p>
      </div>
    </section>
  );
}

export default About;
