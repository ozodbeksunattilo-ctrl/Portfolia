import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE } from "./ease";
import { projects } from "../../data/projects";

// Intro screen: counts to 100 while flipping through project names, then lands on
// "Otabek." and slides away. Parent controls unmount via AnimatePresence.
function Loader({ label, onDone }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  // Preload the background screenshots so each one is ready when its name appears
  useEffect(() => {
    projects.forEach((p) => {
      const img = new Image();
      img.src = p.image;
    });
  }, []);

  useEffect(() => {
    const duration = reduce ? 250 : 2600;
    const start = performance.now();
    let frame;
    let timeout;
    const tick = (now) => {
      // rAF timestamps can be slightly earlier than `start`, so clamp at 0 too
      const p = Math.min(Math.max((now - start) / duration, 0), 1);
      // Gentle ease so every project name stays on screen long enough to read
      setCount(Math.round((1 - Math.pow(1 - p, 1.6)) * 100));
      if (p < 1) frame = requestAnimationFrame(tick);
      else timeout = setTimeout(onDone, reduce ? 0 : 550);
    };
    frame = requestAnimationFrame(tick);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      document.body.style.overflow = prev;
    };
  }, [onDone, reduce]);

  const done = count >= 100;
  const index = Math.min(projects.length - 1, Math.max(0, Math.floor((count / 100) * projects.length)));
  const current = done ? null : projects[index];

  return (
    <motion.div
      role="status"
      aria-label={label}
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-ink px-5 py-6 sm:px-10 sm:py-8"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      {/* Background: the current project's screenshot, dimmed */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence initial={false}>
          {current && (
            <motion.img
              key={current.id}
              src={current.image}
              alt=""
              initial={{ opacity: 0, scale: 1.12 }}
              animate={{ opacity: 0.32, scale: 1.04 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 0.5 }, scale: { duration: 2.4, ease: EASE } }}
              className="absolute inset-0 h-full w-full object-cover object-top grayscale-[40%]"
            />
          )}
        </AnimatePresence>
        <div className="grid-lines absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-ink)_95%)]" />
      </div>

      <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
        <span>Otabek Begmatov</span>
        <span>Frontend Developer</span>
      </div>

      {/* Project index */}
      <ul aria-hidden className="relative hidden flex-col gap-2 self-end font-mono text-[11px] uppercase tracking-[0.18em] sm:flex">
        {projects.map((p, i) => (
          <li
            key={p.id}
            className={`flex items-center justify-end gap-3 transition-colors duration-300 ${
              done || i < index ? "text-dim" : i === index ? "text-paper" : "text-dim/40"
            }`}
          >
            {p.domain}
            <span className={`h-1.5 w-1.5 ${i === index && !done ? "bg-accent" : "bg-transparent"}`} />
          </li>
        ))}
      </ul>

      <div className="relative flex items-end justify-between gap-6">
        <div className="min-w-0">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            {done ? "Portfolio" : `${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")} — ${current.domain}`}
          </p>
          <div className="relative h-[1.05em] overflow-hidden text-[clamp(2.5rem,9vw,8rem)] font-semibold leading-none tracking-[-0.05em]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={done ? "name" : current.id}
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-105%" }}
                transition={{ duration: 0.5, ease: EASE }}
                className="whitespace-nowrap"
              >
                {done ? "Otabek" : current.name}
                <span className="text-accent">.</span>
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        <p className="shrink-0 font-mono text-[clamp(2rem,6vw,5rem)] leading-none tabular-nums text-mute">
          {String(count).padStart(3, "0")}
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-line">
        <div className="h-full bg-accent" style={{ width: `${count}%` }} />
      </div>
    </motion.div>
  );
}

export default Loader;
