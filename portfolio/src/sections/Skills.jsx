import React from "react";
import { siteData } from "../data/siteData";

function Skills() {
  return (
    <section id="skills" className="py-5 bg-white">
      <div className="container">
        <h2 className="mb-4 text-center text-dark">Compétences</h2>
        <div className="row text-center">
          <div className="col-md-4 mb-3">
            <h5>Langages</h5>
            <ul className="list-unstyled">
              {siteData.skills.languages.map((lang, idx) => (
                <li key={idx}>{lang}</li>
              ))}
            </ul>
          </div>
          <div className="col-md-4 mb-3">
            <h5>Frameworks</h5>
            <ul className="list-unstyled">
              {siteData.skills.frameworks.map((fw, idx) => (
                <li key={idx}>{fw}</li>
              ))}
            </ul>
          </div>
          <div className="col-md-4 mb-3">
            <h5>Outils</h5>
            <ul className="list-unstyled">
              {siteData.skills.tools.map((tool, idx) => (
                <li key={idx}>{tool}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
