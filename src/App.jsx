import React from "react";
import { LanguageProvider } from "./context/LanguageContext";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Skills from "./Pages/Skills";
import Experience from "./Pages/Experience";
import Projects from "./Pages/Projects";
import Contact from "./Pages/Contact";

function App() {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-[#020617] text-white">
        {/* 🌌 Premium Space Background */}
        <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
          {/* Purple ambient glow */}
          <div className="purple-glow"></div>

          {/* Moving particles */}
          <div className="stars"></div>

          {/* Big glowing stars */}
          <div className="stars2"></div>

          {/* Meteors */}
          <div className="shooting-stars"></div>

          {/* Bottom neon line */}
          <div className="bottom-line"></div>
        </div>

        {/* Website Content */}
        <main className="relative z-10">
          <Header />

          <Home />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />

          <Footer />
        </main>
      </div>
    </LanguageProvider>
  );
}

export default App;