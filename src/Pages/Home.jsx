import React from "react";
import { TypeAnimation } from "react-type-animation";
import {
  FaArrowRight,
  FaDownload,
  FaGithub,
} from "react-icons/fa";

function Home() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950"
    >
     
      <div className="absolute top-0 left-0 w-[450px] h-[450px] rounded-full bg-cyan-500/20 blur-[180px]" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-blue-500/20 blur-[180px]" />

      <div className="absolute top-40 right-40 w-40 h-40 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute bottom-32 left-32 w-40 h-40 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-6 text-center">

        <p className="text-cyan-400 text-xl font-semibold mb-5">
          👋 Welcome To My Portfolio
        </p>

        <h1 className="text-6xl md:text-8xl font-black text-white">
        Begmatov  Otabek
        </h1>

        <TypeAnimation
          sequence={[
            "Frontend Developer",
            2000,
            "React Developer",
            2000,
            "JavaScript Developer",
            2000,
            "Tailwind CSS Developer",
            2000,
          ]}
          wrapper="h2"
          speed={40}
          repeat={Infinity}
          className="mt-6 text-3xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent"
        />

        <p className="max-w-3xl mx-auto mt-8 text-gray-400 text-lg leading-9">
          I build beautiful, modern and responsive websites using
          HTML, CSS, JavaScript, React and Tailwind CSS.
          My goal is to create fast, clean and user-friendly web experiences.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-5 mt-12">

          <a
            href="#projects"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold flex items-center gap-3 hover:scale-105 duration-300 hover:shadow-[0_0_30px_#22d3ee]"
          >
            View Projects
            <FaArrowRight />
          </a>

          <button className="px-8 py-4 rounded-full border border-cyan-400 text-cyan-400 hover:bg-cyan-500 hover:text-black duration-300 flex items-center gap-3">
            <FaDownload />
            Download CV
          </button>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-2xl text-white hover:border-cyan-400 hover:text-cyan-400 hover:shadow-[0_0_20px_#22d3ee] duration-300"
          >
            <FaGithub />
          </a>

        </div>

        {/* Skills */}
        <div className="flex flex-wrap justify-center gap-4 mt-16">

          {[
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Tailwind CSS",
          ].map((skill) => (
            <div
              key={skill}
              className="px-6 py-3 rounded-full border border-cyan-500/20 bg-white/5 text-cyan-300 hover:bg-cyan-500 hover:text-black duration-300"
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