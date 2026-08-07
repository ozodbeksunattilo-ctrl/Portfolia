import React from "react";
import { FaCode, FaLaptopCode, FaRocket, FaUserGraduate } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

const icons = [FaLaptopCode, FaCode, FaRocket, FaUserGraduate];

function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-slate-950 overflow-hidden">
      {/* Background */}
      <div className="absolute top-20 -left-32 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[140px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center mb-14 sm:mb-20">
          <p className="text-cyan-400 uppercase tracking-[6px] sm:tracking-[8px] font-semibold text-sm sm:text-base">
            {t.about.eyebrow}
          </p>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white mt-4">
            {t.about.titleLine1}
            <span className="text-cyan-400"> {t.about.titleLine2}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          {/* Left */}
          <div>
            <p className="text-gray-300 leading-8 sm:leading-9 text-base sm:text-lg">
              {t.about.greeting} <span className="text-cyan-400 font-bold">Otabek</span>.
              <br />
              <br />
              {t.about.text}
            </p>
          </div>

          {/* Right */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {t.about.cards.map((card, index) => {
              const Icon = icons[index];
              return (
                <div
                  key={card.title}
                  className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 hover:border-cyan-400 duration-300 hover:-translate-y-2"
                >
                  <Icon className="text-4xl sm:text-5xl text-cyan-400 mb-5 sm:mb-6" />
                  <h3 className="text-white text-xl sm:text-2xl font-bold">{card.title}</h3>
                  <p className="text-gray-400 mt-3">{card.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-16 sm:mt-24">
          {t.about.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/5 rounded-3xl p-6 sm:p-8 text-center border border-white/10"
            >
              <h2 className="text-3xl sm:text-5xl font-black text-cyan-400">{stat.value}</h2>
              <p className="text-gray-400 mt-3 text-sm sm:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;