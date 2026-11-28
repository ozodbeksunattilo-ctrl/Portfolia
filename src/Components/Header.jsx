import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";
import { useLanguage, LANGS } from "../context/language";
import { useActiveSection } from "../hooks/useActiveSection";
import { socials } from "../data/profile";
import { EASE } from "./ui/ease";
import Magnetic from "./ui/Magnetic";

const SECTIONS = ["work", "about", "ai", "stack", "awards", "journey", "contact"];

function LangSwitch({ className = "" }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div role="group" aria-label={t.nav.language} className={`flex items-center border border-line ${className}`}>
      {LANGS.map((code) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`px-2.5 py-1.5 font-mono text-[11px] tracking-[0.12em] transition-colors ${
            lang === code ? "bg-paper text-ink" : "text-mute hover:text-paper"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

function Header() {
  const { t } = useLanguage();
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTIONS);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 400 && y > prev && !menu);
  });

  useEffect(() => {
    if (!menu) return;
    const onKey = (e) => e.key === "Escape" && setMenu(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const links = SECTIONS.map((id) => ({ id, title: t.nav[id] }));

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
          scrolled && !menu ? "border-b border-line bg-ink/80 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:h-20 sm:px-10">
          <a href="#home" aria-label={t.nav.home} className="group flex items-center gap-3">
            <span className="relative flex h-8 w-8 items-center justify-center border border-line-strong font-mono text-[11px] tracking-tight transition-colors group-hover:border-accent">
              OB
              <span className="absolute -bottom-px -right-px h-1.5 w-1.5 bg-accent" />
            </span>
            <span className="hidden text-[15px] font-medium tracking-tight sm:block">Otabek Begmatov</span>
          </a>

          <ul className="hidden items-center gap-1 xl:flex">
            {links.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`relative flex items-center gap-2 px-3 py-2 text-[13px] transition-colors ${
                    active === item.id ? "text-paper" : "text-mute hover:text-paper"
                  }`}
                >
                  <span
                    className={`h-1 w-1 bg-accent transition-transform duration-300 ${
                      active === item.id ? "scale-100" : "scale-0"
                    }`}
                  />
                  {item.title}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <LangSwitch className="hidden sm:flex" />
            <div className="hidden md:block">
            <Magnetic strength={0.25}>
              <a
                href="#contact"
                className="group flex items-center gap-2 bg-paper px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-accent"
              >
                {t.nav.talk}
                <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            </div>
            <button
              onClick={() => setMenu((m) => !m)}
              aria-expanded={menu}
              aria-controls="mobile-menu"
              className="flex items-center gap-3 py-2 pl-2 font-mono text-[11px] uppercase tracking-[0.16em] xl:hidden"
            >
              {menu ? t.nav.close : t.nav.menu}
              <span aria-hidden className="relative block h-2.5 w-6">
                <span
                  className={`absolute left-0 h-px w-full bg-paper transition-transform duration-500 ${
                    menu ? "top-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-full bg-paper transition-transform duration-500 ${
                    menu ? "top-1/2 -rotate-45" : "top-full"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-ink px-5 pb-8 pt-24 sm:px-10 xl:hidden"
          >
            <ul className="flex flex-1 flex-col justify-center">
              {links.map((item, i) => (
                <li key={item.id} className="overflow-hidden border-b border-line">
                  <motion.a
                    href={`#${item.id}`}
                    onClick={() => setMenu(false)}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.05 }}
                    className="flex items-baseline justify-between py-3 text-[clamp(2rem,9vw,3.5rem)] font-semibold leading-tight tracking-[-0.04em]"
                  >
                    {item.title}
                    <span className="font-mono text-[11px] tracking-[0.16em] text-mute">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
              <LangSwitch />
              <div className="flex gap-5 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
                {[socials.telegram, socials.github].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;
