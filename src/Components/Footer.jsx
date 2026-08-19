import React from "react";
import {
  FaGithub,
  FaTelegram,
  FaInstagram,
  FaLinkedin,
  FaArrowUp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaHeart,
  FaCode,
} from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative mt-24 sm:mt-32 border-t border-cyan-500/20 bg-slate-950 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12">
          {/* Left */}
          <div>
            <a
              href="#home"
              className="flex items-center gap-2 text-2xl sm:text-3xl font-black tracking-widest bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent hover:scale-110 transition"
            >
              <FaCode className="text-cyan-400 shrink-0" />
              OTABEK.DEV
            </a>

            <p className="text-gray-400 mt-5 leading-8 text-sm sm:text-base">
              {t.footer.role} {t.footer.specializing}
              <span className="text-cyan-400"> HTML</span>,
              <span className="text-cyan-400"> CSS</span>,
              <span className="text-cyan-400"> JavaScript</span>,
              <span className="text-cyan-400"> React</span> {t.nav.talk === "Let's Talk" ? "and" : "va"}
              <span className="text-cyan-400"> Tailwind CSS</span>.
            </p>
          </div>

          <div>
            <h2 className="text-white text-lg sm:text-xl font-bold mb-5 sm:mb-6">
              {t.footer.contactTitle}
            </h2>

            <div className="space-y-4 sm:space-y-5">
              <a
                href="tel:+998942181615"
                className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 duration-300"
              >
                <FaPhoneAlt />
                +998 94 218 16 15
              </a>

              <a
                href="mailto:otabekbegmatov31@gmail.com"
                className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 duration-300 break-all"
              >
                <FaEnvelope className="shrink-0" />
                otabekbegmatov31@gmail.com
              </a>

              <div className="flex items-center gap-4 text-gray-300">
                <FaMapMarkerAlt />
                {t.footer.location}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-white text-lg sm:text-xl font-bold mb-5 sm:mb-6">
              {t.footer.followTitle}
            </h2>

            <div className="flex gap-4 sm:gap-5">
              <a
                href="https://github.com/ozodbeksunattilo-ctrl"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profili"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xl sm:text-2xl text-white hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="https://t.me/begmatovotabek"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram profili"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xl sm:text-2xl text-white hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300"
              >
                <FaTelegram />
              </a>

              <a
                href="https://www.instagram.com/otabek_31.08?igsh=MWg1dXF3dzd4YTJndg=="
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram profili"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xl sm:text-2xl text-white hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.linkedin.com/in/otabek-begmatov-249773427"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profili"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xl sm:text-2xl text-white hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        <div className="my-10 sm:my-12 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-center text-sm sm:text-base flex items-center gap-2 flex-wrap justify-center">
            © {new Date().getFullYear()} OTABEK.DEV. {t.footer.rights}
            <span className="inline-flex items-center gap-1">
              Made with <FaHeart className="text-red-500" /> {t.footer.madeWith}
            </span>
          </p>

          <a
            href="#home"
            aria-label="Yuqoriga qaytish / Scroll to top"
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-black text-lg sm:text-xl hover:scale-110 hover:shadow-[0_0_30px_#22d3ee] duration-300"
          >
            <FaArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;