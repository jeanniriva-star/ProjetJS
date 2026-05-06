import React from "react";

// Import des composants
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contacts";

function App() {
  return (
    <div>
      {/* Navbar fixe */}
      <Navbar />

      {/* Sections du portfolio */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
