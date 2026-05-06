import React from "react";
import { siteData } from "../data/siteData";

function Contact() {
  return (
    <section id="contact" className="py-5 bg-white">
      <div className="container text-center">
        <h2 className="mb-4 text-dark">Contact</h2>
        <p className="text-dark mb-2">
          Email : <a href={`mailto:${siteData.contact.email}`}>{siteData.contact.email}</a>
        </p>
        <p className="mb-2">
          LinkedIn : <a href={siteData.contact.linkedin} target="_blank" rel="noopener noreferrer">{siteData.contact.linkedin}</a>
        </p>
        <p>
          GitHub : <a href={siteData.contact.github} target="_blank" rel="noopener noreferrer">{siteData.contact.github}</a>
        </p>
      </div>
    </section>
  );
}

export default Contact;
