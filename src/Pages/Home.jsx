import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import { useLanguage } from "../context/language";
import { useClock } from "../hooks/useClock";
import { profile, socials } from "../data/profile";
import { Lines } from "../Components/ui/Reveal";
import { EASE } from "../Components/ui/ease";
import Button from "../Components/ui/Button";
import Magnetic from "../Components/ui/Magnetic";
import SocialIcon from "../Components/ui/SocialIcon";

// Token colours for the code card
const tone = {
  kw: "text-accent",
  id: "text-paper",
  k: "text-mute",
  s: "text-[#d8c7a3]",
  b: "text-accent",
  p: "text-dim",
};

const CODE = [
  [["const ", "kw"], ["developer", "id"], [" = {", "p"]],
  [["  name: ", "k"], ['"Otabek Begmatov"', "s"], [",", "p"]],
  [["  role: ", "k"], ['"Frontend Developer"', "s"], [",", "p"]],
  [["  location: ", "k"], ['"Uzbekistan"', "s"], [",", "p"]],
  [["  ships: ", "k"], ["[", "p"]],
  [['    "formo.uz"', "s"], [", ", "p"], ['"zolvi.uz"', "s"], [",", "p"]],
  [['    "educomfort.uz"', "s"], [", ", "p"], ['"mahalladosh.uz"', "s"], [",", "p"]],
  [['    "ustoz-top.vercel.app"', "s"], [",", "p"]],
  [["  ],", "p"]],
  [["  stack: ", "k"], ["[", "p"], ['"React"', "s"], [", ", "p"], ['"Tailwind"', "s"], [", ", "p"], ['"AI"', "s"], ["],", "p"]],
  [["  available: ", "k"], ["true", "b"], [",", "p"]],
  [["};", "p"]],
];
const TOTAL = CODE.reduce((sum, line) => sum + line.reduce((s, [txt]) => s + txt.length, 0), 0);

// Cuts the code down to the first `count` characters; marks the line holding the caret.
function sliceCode(count) {
  let budget = count;
  let caretLine = -1;
  const lines = CODE.map((line, li) => {
    const parts = line.map(([txt, c]) => {
      const part = txt.slice(0, Math.max(0, budget));
      budget -= txt.length;
      return [part, c];
    });
    if (caretLine === -1 && budget <= 0) caretLine = li;
    return parts;
  });
  return { lines, caretLine: caretLine === -1 ? CODE.length - 1 : caretLine };
}

function CodeCard({ play }) {
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const shown = reduce ? TOTAL : typed;

  useEffect(() => {
    if (!play || reduce) return;
    const id = setInterval(() => {
      setTyped((n) => {
        if (n >= TOTAL) {
          clearInterval(id);
          return n;
        }
        return n + 2;
      });
    }, 18);
    return () => clearInterval(id);
  }, [play, reduce]);

  const { lines, caretLine } = sliceCode(shown);
  return (
    <figure className="relative border border-line bg-ink-2/80 backdrop-blur-sm">
      <figcaption className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[11px] text-mute">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2 w-2 bg-line-strong" />
          <span className="h-2 w-2 bg-line-strong" />
          <span className="h-2 w-2 bg-accent" />
        </span>
        <span>developer.js</span>
        <span aria-hidden>JS</span>
      </figcaption>
      <pre
        role="img"
        aria-label="const developer = { name: Otabek Begmatov, role: Frontend Developer, location: Uzbekistan, available: true }"
        className="overflow-hidden px-4 py-5 font-mono text-[11.5px] leading-[1.85] sm:text-[12.5px]"
      >
        <code aria-hidden>
          {lines.map((line, li) => {
            if (li > caretLine) return <span key={li} className="block">&nbsp;</span>;
            return (
              <span key={li} className="flex">
                <span className="mr-4 w-5 shrink-0 select-none text-right text-dim/60">{li + 1}</span>
                <span className="whitespace-pre">
                  {line.map(([part, c], ti) =>
                    part ? (
                      <span key={ti} className={tone[c]}>
                        {part}
                      </span>
                    ) : null
                  )}
                  {li === caretLine && (
                    <span className="caret ml-px inline-block h-[1.1em] w-[7px] translate-y-[3px] bg-accent" />
                  )}
                </span>
              </span>
            );
          })}
        </code>
      </pre>
    </figure>
  );
}

function Rotator({ words }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="block whitespace-nowrap"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Home({ ready }) {
  const { t } = useLanguage();
  const h = t.hero;
  const time = useClock();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const spotlight = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const appear = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={spotlight}
      className="relative flex min-h-svh flex-col overflow-hidden pt-16 sm:pt-20"
    >
      {/* Interactive background */}
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,#000,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(560px circle at var(--mx, 75%) var(--my, 35%), rgb(255 91 31 / 0.11), transparent 65%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 sm:px-10">
        {/* Meta row */}
        <motion.div
          {...appear(0.1)}
          className="grid grid-cols-2 gap-x-6 gap-y-3 border-b border-line py-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-mute sm:text-[11px] md:grid-cols-4"
        >
          <span className="col-span-2 flex items-center gap-2.5 text-paper md:col-span-1">
            <span className="relative flex h-2 w-2">
              <span className="ping-soft absolute inset-0 rounded-full bg-accent" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            {h.available}
          </span>
          <span>
            <span className="text-dim">◢ </span>
            {h.location}
          </span>
          <span className="tabular-nums">
            {h.localTime} <span className="text-paper">{time}</span>
          </span>
          <span className="hidden text-right text-paper md:block">
            <Rotator words={h.brand} />
          </span>
        </motion.div>

        {/* Name */}
        <motion.div style={{ y: nameY, opacity: fade }} className="relative mt-10 sm:mt-14">
          <h1 className="text-[clamp(3.4rem,14.6vw,14rem)] font-semibold uppercase leading-[0.84] tracking-[-0.065em]">
            <span className="sr-only">Otabek Begmatov — {h.role}</span>
            <span aria-hidden>
              <Lines
                play={ready}
                delay={0.15}
                lines={[
                  "Otabek",
                  <span className="block pr-[0.05em] text-right">
                    Begmatov<span className="text-accent">.</span>
                  </span>,
                ]}
              />
            </span>
          </h1>

          <motion.p
            {...appear(0.55)}
            aria-hidden
            className="mt-6 font-serif text-[clamp(1.6rem,5vw,2.25rem)] italic leading-[0.95] text-accent lg:absolute lg:bottom-[0.35em] lg:left-0 lg:mt-0 lg:text-[clamp(1.75rem,2.6vw,2.75rem)]"
          >
            Frontend
            <br className="hidden lg:block" /> Developer
          </motion.p>
        </motion.div>

        {/* Intro + code */}
        <div className="mt-10 grid gap-12 pb-12 sm:mt-14 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.div {...appear(0.7)} className="lg:col-span-6 xl:col-span-5">
            <p className="max-w-xl text-[clamp(1.5rem,2.4vw,2.1rem)] font-medium leading-[1.15] tracking-[-0.03em]">
              {h.tagline}
            </p>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-mute">{h.description}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="#work" icon={FiArrowDownRight}>
                {h.explore}
              </Button>
              {profile.cv && (
                <Button href={profile.cv} variant="ghost" icon={FiDownload} download>
                  {h.cv}
                </Button>
              )}
              <div className="flex gap-3">
                {[socials.github, socials.telegram, socials.instagram].map(({ id, label, href }) => (
                  <Magnetic key={label} strength={0.3}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="block transition-transform duration-500 ease-out-expo hover:-translate-y-1 hover:-rotate-6"
                    >
                      <SocialIcon id={id} size={50} />
                    </a>
                  </Magnetic>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div {...appear(0.85)} className="lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8">
            <CodeCard play={ready} />
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          {...appear(1)}
          className="mt-auto flex items-center justify-between gap-6 border-t border-line py-5 font-mono text-[11px] uppercase tracking-[0.16em] text-mute"
        >
          <a href="#work" className="group flex items-center gap-3 hover:text-paper">
            <span className="relative block h-8 w-px overflow-hidden bg-line">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-accent"
                animate={{ y: ["-100%", "200%"] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
            {h.scroll}
          </a>
          <p className="hidden text-right normal-case tracking-normal sm:block">
            <span className="font-serif text-[17px] italic text-mute">{h.manifesto}</span>{" "}
            <span className="font-sans text-[13px] text-paper">{h.manifesto2}</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
