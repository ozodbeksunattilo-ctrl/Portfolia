import React, { useState } from "react";
import { FaBars, FaTimes, FaGlobe } from "react-icons/fa";

function Header() {
  const [menu, setMenu] = useState(false);
  const [lang, setLang] = useState("EN");

  const translations = {
    UZ: {
      home: "Bosh sahifa",
      about: "Men haqimda",
      skills: "Ko'nikmalar",
      experience: "Tajriba",
      projects: "Loyihalar",
      contact: "Aloqa",
      talk: "Bog'lanish",
    },

    EN: {
      home: "Home",
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      talk: "Let's Talk",
    },

    RU: {
      home: "Главная",
      about: "Обо мне",
      skills: "Навыки",
      experience: "Опыт",
      projects: "Проекты",
      contact: "Контакты",
      talk: "Связаться",
    },
  };

  const t = translations[lang];

  const navLinks = [
    { title: t.home, id: "home" },
    { title: t.about, id: "about" },
    { title: t.skills, id: "skills" },
    { title: t.experience, id: "experience" },
    { title: t.projects, id: "projects" },
    { title: t.contact, id: "contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-2xl border-b border-cyan-500/20">

      <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="text-3xl font-black tracking-widest bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent hover:scale-105 duration-300"
        >
          &lt;DEV/&gt;
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-10 text-gray-300 font-medium">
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

        {/* Right */}
        <div className="hidden lg:flex items-center gap-4">

          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-2">

            <FaGlobe className="text-cyan-400" />

            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="bg-transparent text-white outline-none cursor-pointer"
            >
              <option value="UZ" className="text-black">
                UZ
              </option>

              <option value="EN" className="text-black">
                EN
              </option>

              <option value="RU" className="text-black">
                RU
              </option>
            </select>

          </div>

          <a
            href="#contact"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 font-semibold hover:scale-105 hover:shadow-[0_0_25px_#22d3ee] duration-300"
          >
            {t.talk}
          </a>

        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenu(!menu)}
          className="lg:hidden text-2xl text-white"
        >
          {menu ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          menu ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="bg-slate-900/95 backdrop-blur-xl border-t border-white/10 flex flex-col gap-5 p-6">

          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenu(false)}
              className="text-gray-300 hover:text-cyan-400 duration-300"
            >
              {item.title}
            </a>
          ))}

          <div className="flex items-center gap-3">

            <FaGlobe className="text-cyan-400" />

            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="bg-slate-800 text-white rounded-lg px-3 py-2"
            >
              <option value="UZ">UZ</option>
              <option value="EN">EN</option>
              <option value="RU">RU</option>
            </select>

          </div>

          <a
            href="#contact"
            onClick={() => setMenu(false)}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-xl text-center font-semibold hover:scale-105 duration-300"
          >
            {t.talk}
          </a>

        </div>
      </div>

    </header>
  );
}

export default Header;