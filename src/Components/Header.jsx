import React, { useState, useEffect } from "react";
import { FaBars, FaTimes, FaGlobe, FaCode } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

function useClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-GB", {
          timeZone: "Asia/Tashkent",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function Header() {
  const [menu, setMenu] = useState(false);
  const { lang, setLang, t } = useLanguage();
  
  // Agar soat kerak bo'lsa shu yerda chaqirib ishlatishingiz mumkin:
  // const time = useClock();

  const navLinks = [
    { title: t.nav.home, id: "home" },
    { title: t.nav.about, id: "about" },
    { title: t.nav.skills, id: "skills" },
    { title: t.nav.experience, id: "experience" },
    { title: t.nav.projects, id: "projects" },
    { title: t.nav.contact, id: "contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-2xl border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto h-20 px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 text-xl sm:text-2xl lg:text-3xl font-black tracking-widest bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent hover:scale-105 duration-300"
        >
          <FaCode className="text-cyan-400 shrink-0" />
          OTABEK.DEV
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 text-gray-300 font-medium">
          {navLinks.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="relative group hover:text-cyan-400 duration-300"
              >
                {item.title}
                <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Right (Desktop) */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Chiroyli Select (Til tanlash) */}
          <div className="relative flex items-center bg-white/5 border border-white/10 rounded-full px-3.5 py-2 hover:border-cyan-500/50 transition-all duration-300 shadow-inner">
            <label htmlFor="lang-select-desktop" className="sr-only">Tilni tanlash</label>
            <FaGlobe className="text-cyan-400 mr-2 text-sm" />
            <select
              id="lang-select-desktop"
              aria-label="Tilni tanlash / Select language"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="bg-transparent text-white text-sm font-semibold outline-none cursor-pointer appearance-none pr-5 focus:ring-0"
            >
              <option value="UZ" className="bg-slate-900 text-white py-1">O'Z</option>
              <option value="EN" className="bg-slate-900 text-white py-1">ENG</option>
              <option value="RU" className="bg-slate-900 text-white py-1">РУС</option>
            </select>
            {/* Custom arrow indicator */}
            <div className="pointer-events-none absolute right-3 text-cyan-400 text-xs">
              ▼
            </div>
          </div>

          <a
            href="#contact"
            className="px-5 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 font-semibold text-white hover:scale-105 hover:shadow-[0_0_25px_#22d3ee] duration-300 whitespace-nowrap"
          >
            {t.nav.talk}
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenu(!menu)}
          className="lg:hidden text-2xl text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          {menu ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          menu ? "max-h-[600px]" : "max-h-0"
        }`}
      >
        <div className="bg-slate-900/95 backdrop-blur-xl border-t border-white/10 flex flex-col gap-5 p-6">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenu(false)}
              className="text-gray-300 hover:text-cyan-400 duration-300 text-lg font-medium"
            >
              {item.title}
            </a>
          ))}

          {/* Mobile Select (Til tanlash) */}
          <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl px-4 py-3">
            <label htmlFor="lang-select-mobile" className="flex items-center gap-2.5 text-white font-medium cursor-pointer">
              <FaGlobe className="text-cyan-400" />
              <span>Til / Language</span>
            </label>
            <select
              id="lang-select-mobile"
              aria-label="Tilni tanlash / Select language"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="bg-slate-800 text-white border border-white/10 rounded-lg px-3 py-1.5 outline-none cursor-pointer font-medium"
            >
              <option value="UZ" className="bg-slate-900 text-white">O'Z</option>
              <option value="EN" className="bg-slate-900 text-white">ENG</option>
              <option value="RU" className="bg-slate-900 text-white">РУС</option>
            </select>
          </div>

          <a
            href="#contact"
            onClick={() => setMenu(false)}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-xl text-center font-semibold hover:scale-105 duration-300 shadow-lg shadow-cyan-500/20"
          >
            {t.nav.talk}
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;