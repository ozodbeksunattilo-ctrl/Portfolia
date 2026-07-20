import React from "react";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaCode,
  FaRocket,
} from "react-icons/fa";

const experience = [
  {
    year: "2023",
    title: "Frontend Learning Started",
    icon: <FaGraduationCap />,
    description:
      "Started my frontend journey by learning HTML and CSS. Built my first responsive web pages.",
  },
  {
    year: "2024",
    title: "JavaScript Developer",
    icon: <FaCode />,
    description:
      "Learned ES6+, DOM, API, Async/Await, CRUD operations and improved problem solving skills.",
  },
  {
    year: "2025",
    title: "React Developer",
    icon: <FaLaptopCode />,
    description:
      "Worked with React, React Router, Axios, Tailwind CSS and REST APIs to build modern applications.",
  },
  {
    year: "2026",
    title: "Portfolio & Freelance",
    icon: <FaRocket />,
    description:
      "Built a professional portfolio and started working on real-world freelance projects.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="relative py-28 bg-slate-950 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-32 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[150px]"></div>

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-20">
          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold">
            Journey
          </p>

          <h2 className="text-5xl md:text-6xl font-black text-white mt-4">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            My learning path from the first HTML page to building modern React
            applications.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-6 lg:left-1/2 top-0 h-full w-1 bg-gradient-to-b from-cyan-400 to-blue-500 lg:-translate-x-1/2"></div>

          {experience.map((item, index) => (
            <div
              key={index}
              className={`relative mb-16 flex ${
                index % 2 === 0
                  ? "lg:justify-start"
                  : "lg:justify-end"
              }`}
            >
              {/* Icon */}
              <div className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-2xl text-white shadow-[0_0_25px_rgba(34,211,238,.5)]">
                {item.icon}
              </div>

              {/* Card */}
              <div className="ml-20 lg:ml-0 lg:w-[45%]">
                <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,.3)]">
                  <span className="inline-block px-4 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400">
                    {item.year}
                  </span>

                  <h3 className="text-2xl font-bold text-white mt-5">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 leading-8 mt-4">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;