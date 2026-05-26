import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [lightMode, setLightMode] = useState(false);

  return (
    <div className={lightMode ? "light-mode" : "bg-slate-950 text-white"}>
      
      {/* Toggle Button */}
      <button
        onClick={() => setLightMode(!lightMode)}
        className="fixed bottom-6 right-6 z-[999] bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-full shadow-2xl font-semibold transition duration-300"
      >
        {lightMode ? "Dark" : "Light"}
      </button>

      {/* Portfolio Container */}
      <div className="portfolio-scale">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;