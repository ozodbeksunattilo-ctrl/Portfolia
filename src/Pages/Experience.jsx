import React, { useState } from "react";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaCode,
  FaRocket,
  FaAward,
  FaSearchPlus,
  FaTimes,
  FaUsers,
  FaCalendarAlt,
  FaBuilding,
} from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

const icons = [FaGraduationCap, FaCode, FaLaptopCode, FaRocket];
const years = ["2023", "2024", "2025", "2026"];

function Experience() {
  const { t } = useLanguage();
  const [selectedCert, setSelectedCert] = useState(null);

  const certificates = t.experience.certificates || [];

  return (
    <section id="experience" className="relative py-20 sm:py-28 bg-slate-950 overflow-hidden">
      <div className="absolute -top-32 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[150px]"></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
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

          <p className="text-gray-300 mt-5 sm:mt-6 max-w-2xl mx-auto text-sm sm:text-base">
            {t.experience.text}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mb-24">
          <div className="absolute left-6 lg:left-1/2 top-0 h-full w-1 bg-gradient-to-b from-cyan-400 to-blue-500 lg:-translate-x-1/2"></div>

          {t.experience.items.map((item, index) => {
            const Icon = icons[index % icons.length];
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

                    <p className="text-gray-300 leading-7 sm:leading-8 mt-3 sm:mt-4 text-sm sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Certificates & Achievements Showcase Section */}
        {certificates.length > 0 && (
          <div className="mt-20 pt-16 border-t border-cyan-500/20">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-4">
                <FaAward className="text-cyan-400" />
                {t.experience.certificatesTitle}
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
                {t.experience.certificatesSubtitle}
              </h3>
            </div>

            <div className="grid md:grid-cols-1 gap-8 max-w-4xl mx-auto">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="group relative rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl p-6 sm:p-8 overflow-hidden hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(34,211,238,0.25)] transition-all duration-500"
                >
                  <div className="grid lg:grid-cols-[1fr_1.3fr] gap-6 sm:gap-8 items-center">
                    {/* Image Preview Box */}
                    <div
                      onClick={() => setSelectedCert(cert)}
                      className="relative rounded-2xl overflow-hidden border border-white/10 cursor-pointer group/img aspect-[4/3] bg-slate-900 shadow-xl"
                    >
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-cyan-950/60 backdrop-blur-xs opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 text-white">
                        <FaSearchPlus className="text-3xl text-cyan-400 animate-bounce" />
                        <span className="font-semibold text-sm tracking-wide bg-cyan-500/80 px-3 py-1 rounded-full border border-cyan-300/50">
                          Sertifikatni kattalashtirish
                        </span>
                      </div>
                    </div>

                    {/* Certificate Details */}
                    <div className="flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-3 flex-wrap">
                          <span className="px-3.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 font-mono text-xs uppercase tracking-wider font-semibold">
                            {cert.badge}
                          </span>
                          <span className="text-gray-400 font-mono text-xs">
                            ID: {cert.certId}
                          </span>
                        </div>

                        <h4 className="text-xl sm:text-2xl font-bold text-white leading-snug group-hover:text-cyan-300 transition-colors">
                          {cert.title}
                        </h4>

                        <div className="mt-4 space-y-2 text-xs sm:text-sm text-gray-300 font-medium">
                          <div className="flex items-center gap-2 text-cyan-300">
                            <FaBuilding className="shrink-0 text-cyan-400" />
                            <span>{cert.issuer}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-300">
                            <FaUsers className="shrink-0 text-cyan-400" />
                            <span>Jamoa / Team: <strong className="text-white">{cert.group}</strong></span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-300">
                            <FaCalendarAlt className="shrink-0 text-cyan-400" />
                            <span>Sana: {cert.date}</span>
                          </div>
                        </div>

                        <p className="mt-4 text-gray-300 text-sm leading-relaxed">
                          {cert.description}
                        </p>
                      </div>

                      <div className="mt-6">
                        <button
                          onClick={() => setSelectedCert(cert)}
                          aria-label={`${cert.title} sertifikatini ko'rish`}
                          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm hover:scale-105 hover:shadow-[0_0_25px_#22d3ee] transition-all duration-300"
                        >
                          <FaSearchPlus />
                          Sertifikatni ko'rish
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Certificate Image Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-fadeIn"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 border border-cyan-500/40 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.3)] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedCert(null)}
              aria-label="Yopish"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-cyan-500 hover:text-black border border-white/20 flex items-center justify-center text-white text-lg transition-colors"
            >
              <FaTimes />
            </button>

            <div className="mb-4 pr-12">
              <h4 className="text-lg sm:text-xl font-bold text-white">
                {selectedCert.title}
              </h4>
              <p className="text-cyan-400 font-mono text-xs sm:text-sm mt-1">
                {selectedCert.issuer} — {selectedCert.date}
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 max-h-[75vh] flex items-center justify-center bg-black">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Experience;