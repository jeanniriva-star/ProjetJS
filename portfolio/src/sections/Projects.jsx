import React from "react";
import { siteData } from "../data/siteData";

function Projects() {
  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <h2 className="mb-4 text-center text-dark">Projets</h2>
        <div className="row">
          {siteData.projects.map((project, idx) => (
            <div className="col-md-6 col-lg-4 mb-4" key={idx}>
              <div className="card h-100 shadow-sm">
                <img
                  src={project.image}
                  className="card-img-top"
                  alt={project.name}
                />
                <div className="card-body">
                  <h5 className="card-title">{project.name}</h5>
                  <p className="card-text">{project.description}</p>
                  <p>
                    <strong>Stack:</strong> {project.stack.join(", ")}
                  </p>
                  <a href={project.github} className="btn btn-sm btn-dark me-2" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                  <a href={project.demo} className="btn btn-sm btn-warning" target="_blank" rel="noopener noreferrer">
                    Démo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
