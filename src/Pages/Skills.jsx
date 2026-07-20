import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const skills = [
  {
    name: "HTML",
    icon: <FaHtml5 className="text-orange-500 text-6xl" />,
    level: 95,
  },
  {
    name: "CSS",
    icon: <FaCss3Alt className="text-blue-500 text-6xl" />,
    level: 90,
  },
  {
    name: "JavaScript",
    icon: <FaJs className="text-yellow-400 text-6xl" />,
    level: 85,
  },
  {
    name: "React",
    icon: <FaReact className="text-cyan-400 text-6xl animate-spin [animation-duration:8s]" />,
    level: 80,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-sky-400 text-6xl" />,
    level: 90,
  },
  {
    name: "Git & GitHub",
    icon: (
      <div className="flex gap-3">
        <FaGitAlt className="text-orange-500 text-6xl" />
        <FaGithub className="text-white text-6xl" />
      </div>
    ),
    level: 80,
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="relative py-28 bg-slate-950 overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute -top-24 left-0 w-80 h-80 bg-cyan-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 blur-[120px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold">
            My Skills
          </p>

          <h2 className="text-5xl md:text-6xl font-black text-white mt-4">
            Technologies I
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Use
            </span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-6 leading-8">
            HTML, CSS, JavaScript, React, Tailwind CSS va Git yordamida
            zamonaviy, tezkor va responsive web ilovalar yarataman.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 transition-all duration-500 hover:-translate-y-3 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]"
            >
              <div className="flex justify-between items-start">
                <div>{skill.icon}</div>

                <span className="text-3xl font-black text-cyan-400">
                  {skill.level}%
                </span>
              </div>

              <h3 className="mt-8 text-2xl font-bold text-white">
                {skill.name}
              </h3>

              <div className="mt-6 h-3 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-1000"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;