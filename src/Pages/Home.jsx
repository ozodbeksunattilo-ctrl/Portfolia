import React from "react";
import { TypeAnimation } from "react-type-animation";
import { FaArrowRight, FaDownload, FaGithub } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

function Home() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 px-4"
    >
      <div className="absolute top-0 left-0 w-72 h-72 sm:w-[450px] sm:h-[450px] rounded-full bg-cyan-500/20 blur-[120px] sm:blur-[180px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 sm:w-[450px] sm:h-[450px] rounded-full bg-blue-500/20 blur-[120px] sm:blur-[180px]" />

      <div className="absolute top-40 right-10 sm:right-40 w-24 h-24 sm:w-40 sm:h-40 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute bottom-32 left-10 sm:left-32 w-24 h-24 sm:w-40 sm:h-40 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-2 sm:px-6 text-center pt-24 pb-16">
        <p className="text-cyan-400 text-base sm:text-xl font-semibold mb-5">
          {t.hero.welcome}
        </p>

        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white break-words">
          Begmatov Otabek
        </h1>

        <TypeAnimation
          sequence={t.hero.roles.flatMap((role) => [role, 2000])}
          wrapper="h2"
          speed={40}
          repeat={Infinity}
          className="mt-6 text-xl sm:text-3xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent"
        />

        <p className="max-w-3xl mx-auto mt-8 text-gray-400 text-base sm:text-lg leading-8 sm:leading-9">
          {t.hero.text}
        </p>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-5 mt-10 sm:mt-12">
          <a
            href="#projects"
            className="px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold flex items-center gap-3 hover:scale-105 duration-300 hover:shadow-[0_0_30px_#22d3ee]"
          >
            {t.hero.viewProjects}
            <FaArrowRight />
          </a>

          <button className="px-6 sm:px-8 py-3 sm:py-4 rounded-full border border-cyan-400 text-cyan-400 hover:bg-cyan-500 hover:text-black duration-300 flex items-center gap-3">
            <FaDownload />
            {t.hero.downloadCV}
          </button>

          <a
            href="https://github.com/ozodbeksunattilo-ctrl"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profili"
            className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-2xl text-white hover:border-cyan-400 hover:text-cyan-400 hover:shadow-[0_0_20px_#22d3ee] duration-300"
          >
            <FaGithub />
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-14 sm:mt-16">
          {["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"].map((skill) => (
            <div
              key={skill}
              className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border border-cyan-500/20 bg-white/5 text-cyan-300 text-sm sm:text-base hover:bg-cyan-500 hover:text-black duration-300"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;