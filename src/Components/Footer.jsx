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
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      id="contact"
      className="relative mt-32 border-t border-cyan-500/20 bg-slate-950 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-3 gap-12">

          {/* Left */}
          <div>
           <a
          href="#home"
          className="
          text-3xl
          font-black
          tracking-widest
          bg-gradient-to-r
          from-cyan-400
          via-blue-400
          to-purple-400
          bg-clip-text
          text-transparent
          hover:scale-110
          transition
          "
        >
          &lt;DEV/&gt;
        </a>

            <p className="text-gray-400 mt-5 leading-8">
              Frontend Developer specializing in
              <span className="text-cyan-400"> HTML</span>,
              <span className="text-cyan-400"> CSS</span>,
              <span className="text-cyan-400"> JavaScript</span>,
              <span className="text-cyan-400"> React</span> va
              <span className="text-cyan-400"> Tailwind CSS</span>.
            </p>
          </div>

          <div>
            <h2 className="text-white text-xl font-bold mb-6">
              Contact
            </h2>

            <div className="space-y-5">

              <a
                href="tel:+998942181615"
                className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 duration-300"
              >
                <FaPhoneAlt />
                +998 94 218 16 15
              </a>

              <a
                href="mailto:example@gmail.com"
                className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 duration-300"
              >
                <FaEnvelope />
                example@gmail.com
              </a>

              <div className="flex items-center gap-4 text-gray-300">
                <FaMapMarkerAlt />
                Uzbekistan
              </div>

            </div>
          </div>

          <div>
            <h2 className="text-white text-xl font-bold mb-6">
              Follow Me
            </h2>

            <div className="flex gap-5">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl text-white hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="https://web.telegram.org/k/"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl text-white hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300"
              >
                <FaTelegram />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl text-white hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl text-white hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300"
              >
                <FaLinkedin />
              </a>

            </div>
          </div>

        </div>

        <div className="my-12 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <p className="text-gray-500 text-center">
            © {new Date().getFullYear()} OS Portfolio. Made with ❤️ using React &
            Tailwind CSS.
          </p>

          <a
            href="#home"
            className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-black text-xl hover:scale-110 hover:shadow-[0_0_30px_#22d3ee] duration-300"
          >
            <FaArrowUp />
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;