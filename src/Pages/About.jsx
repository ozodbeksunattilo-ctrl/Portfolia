import React from "react";
import {
  FaCode,
  FaLaptopCode,
  FaRocket,
  FaUserGraduate,
} from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="relative py-32 bg-slate-950 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-20 -left-32 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[140px]"></div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Title */}
        <div className="text-center mb-20">

          <p className="text-cyan-400 uppercase tracking-[8px] font-semibold">
            About Me
          </p>

          <h2 className="text-5xl md:text-6xl font-black text-white mt-4">
            Turning Ideas Into
            <span className="text-cyan-400"> Modern Websites</span>
          </h2>

        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>

            <p className="text-gray-300 leading-9 text-lg">

              Assalomu alaykum! Men <span className="text-cyan-400 font-bold">Otabek</span>.

              <br /><br />

              Frontend dasturchiman. HTML, CSS, JavaScript,
              React va Tailwind CSS yordamida zamonaviy,
              tezkor va responsive web ilovalar yarataman.

              <br /><br />

              Kod yozish, yangi texnologiyalarni o'rganish va
              foydalanuvchilar uchun qulay interfeyslar yaratish
              menga juda yoqadi.

            </p>

          </div>

          {/* Right */}
          <div className="grid grid-cols-2 gap-6">

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400 duration-300 hover:-translate-y-2">
              <FaLaptopCode className="text-5xl text-cyan-400 mb-6" />

              <h3 className="text-white text-2xl font-bold">
                Frontend
              </h3>

              <p className="text-gray-400 mt-3">
                Responsive va zamonaviy web saytlar.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400 duration-300 hover:-translate-y-2">
              <FaCode className="text-5xl text-cyan-400 mb-6" />

              <h3 className="text-white text-2xl font-bold">
                Clean Code
              </h3>

              <p className="text-gray-400 mt-3">
                Toza va tushunarli kod yozishga e'tibor beraman.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400 duration-300 hover:-translate-y-2">
              <FaRocket className="text-5xl text-cyan-400 mb-6" />

              <h3 className="text-white text-2xl font-bold">
                Performance
              </h3>

              <p className="text-gray-400 mt-3">
                Tez ishlaydigan va optimallashtirilgan loyihalar.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400 duration-300 hover:-translate-y-2">
              <FaUserGraduate className="text-5xl text-cyan-400 mb-6" />

              <h3 className="text-white text-2xl font-bold">
                Learning
              </h3>

              <p className="text-gray-400 mt-3">
                Har kuni yangi texnologiyalarni o'rganaman.
              </p>
            </div>

          </div>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24">

          <div className="bg-white/5 rounded-3xl p-8 text-center border border-white/10">
            <h2 className="text-5xl font-black text-cyan-400">20+</h2>
            <p className="text-gray-400 mt-3">Projects</p>
          </div>

          <div className="bg-white/5 rounded-3xl p-8 text-center border border-white/10">
            <h2 className="text-5xl font-black text-cyan-400">5+</h2>
            <p className="text-gray-400 mt-3">Technologies</p>
          </div>

          <div className="bg-white/5 rounded-3xl p-8 text-center border border-white/10">
            <h2 className="text-5xl font-black text-cyan-400">100%</h2>
            <p className="text-gray-400 mt-3">Responsive</p>
          </div>

          <div className="bg-white/5 rounded-3xl p-8 text-center border border-white/10">
            <h2 className="text-5xl font-black text-cyan-400">24/7</h2>
            <p className="text-gray-400 mt-3">Learning</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;