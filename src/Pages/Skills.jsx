import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import { useLanguage } from "../context/LanguageContext";

const skillsList = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-5xl sm:text-6xl" />, level: 95 },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-5xl sm:text-6xl" />, level: 90 },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400 text-5xl sm:text-6xl" />, level: 85 },
  {
    name: "React",
    icon: <FaReact className="text-cyan-400 text-5xl sm:text-6xl animate-spin [animation-duration:8s]" style={{ willChange: "transform" }} />,
    level: 80,
  },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400 text-5xl sm:text-6xl" />, level: 90 },
  {
    name: "Git & GitHub",
    icon: (
      <div className="flex gap-3">
        <FaGitAlt className="text-orange-500 text-5xl sm:text-6xl" />
        <FaGithub className="text-white text-5xl sm:text-6xl" />
      </div>
    ),
    level: 80,
  },
];

function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="relative py-20 sm:py-28 bg-slate-950 overflow-hidden">
      <div className="absolute -top-24 left-0 w-80 h-80 bg-cyan-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 blur-[120px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <p className="uppercase tracking-[6px] sm:tracking-[8px] text-cyan-400 font-semibold text-sm sm:text-base">
            {t.skills.eyebrow}
          </p>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white mt-4">
            {t.skills.titleLine1}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}
              {t.skills.titleLine2}
            </span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5 sm:mt-6 leading-7 sm:leading-8 text-sm sm:text-base">
            {t.skills.text}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {skillsList.map((skill) => (
            <div
              key={skill.name}
              className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8 transition-all duration-500 hover:-translate-y-3 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]"
            >
              <div className="flex justify-between items-start">
                <div>{skill.icon}</div>
                <span className="text-2xl sm:text-3xl font-black text-cyan-400">{skill.level}%</span>
              </div>

              <h3 className="mt-6 sm:mt-8 text-xl sm:text-2xl font-bold text-white">{skill.name}</h3>

              <div className="mt-5 sm:mt-6 h-3 w-full rounded-full bg-slate-800 overflow-hidden">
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