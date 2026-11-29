import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { LanguageProvider } from "./context/LanguageContext";
import { useLanguage } from "./context/language";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Loader from "./Components/ui/Loader";
import AmbientLogos from "./Components/ui/AmbientLogos";

import Home from "./Pages/Home";
import Projects from "./Pages/Projects";
import About from "./Pages/About";
import AITools from "./Pages/AITools";
import Skills from "./Pages/Skills";
import Bots from "./Pages/Bots";
import Certificates from "./Pages/Certificates";
import Experience from "./Pages/Experience";
import Contact from "./Pages/Contact";

function Site() {
  const { t } = useLanguage();
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-ink text-paper">
      <AnimatePresence>{!ready && <Loader key="loader" label={t.loader} onDone={done} />}</AnimatePresence>
      {ready && <AmbientLogos />}
      <div aria-hidden className="grain" />

      <Header />
      <main className="relative">
        <Home ready={ready} />
        <Projects />
        <About />
        <AITools />
        <Skills />
        <Bots />
        <Certificates />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Site />
      </MotionConfig>
    </LanguageProvider>
  );
}

export default App;
