import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaGhost, FaCode } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4 sm:px-6 relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-cyan-500/20 blur-3xl rounded-full top-20 left-10 sm:left-20"></div>
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-purple-500/20 blur-3xl rounded-full bottom-20 right-10 sm:right-20"></div>

      <div className="relative z-10 text-center bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 sm:p-10 md:p-14 max-w-xl shadow-2xl">
        <div className="flex justify-center items-center gap-3">
          <FaGhost className="text-5xl sm:text-6xl text-cyan-400 animate-bounce" />
          <FaCode className="text-4xl sm:text-5xl text-purple-400" />
        </div>

        <h1 className="text-6xl sm:text-8xl md:text-9xl font-black mt-8 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-bold mt-5">{t.notFound.title}</h2>

        <p className="text-gray-400 mt-4 leading-relaxed text-sm sm:text-base">
          {t.notFound.text}
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold hover:scale-110 hover:shadow-[0_0_30px_#22d3ee] transition"
        >
          <FaHome />
          {t.notFound.backHome}
        </Link>
      </div>
    </section>
  );
}

export default NotFound;