import React from "react";
import { FaGraduationCap, FaLaptopCode, FaCode, FaRocket } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

const icons = [FaGraduationCap, FaCode, FaLaptopCode, FaRocket];
const years = ["2025", "2025", "2026", "2026"]; // shu yerda xohlagan yillaringizni yozing

function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="relative py-20 sm:py-28 bg-slate-950 overflow-hidden">
      <div className="absolute -top-32 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[150px]"></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center mb-14 sm:mb-20">
          <p className="uppercase tracking-[6px] sm:tracking-[8px] text-cyan-400 font-semibold text-sm sm:text-base">
            {t.experience.eyebrow}
          </p>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white mt-4">
            {t.experience.titleLine1}{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {t.experience.titleLine2}
            </span>
          </h2>

          <p className="text-gray-400 mt-5 sm:mt-6 max-w-2xl mx-auto text-sm sm:text-base">
            {t.experience.text}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-6 lg:left-1/2 top-0 h-full w-1 bg-gradient-to-b from-cyan-400 to-blue-500 lg:-translate-x-1/2"></div>

          {t.experience.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <div
                key={item.year ?? index}
                className={`relative mb-12 sm:mb-16 flex ${
                  index % 2 === 0 ? "lg:justify-start" : "lg:justify-end"
                }`}
              >
                {/* Icon */}
                <div className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-xl sm:text-2xl text-white shadow-[0_0_25px_rgba(34,211,238,.5)]">
                  <Icon />
                </div>

                {/* Card */}
                <div className="ml-16 sm:ml-20 lg:ml-0 lg:w-[45%]">
                  <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8 transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,.3)]">
                    <span className="inline-block px-4 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400 text-sm sm:text-base">
                      {years[index] ?? item.year}
                    </span>

                    <h3 className="text-xl sm:text-2xl font-bold text-white mt-4 sm:mt-5">
                      {item.title}
                    </h3>

                    <p className="text-gray-400 leading-7 sm:leading-8 mt-3 sm:mt-4 text-sm sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Experience;