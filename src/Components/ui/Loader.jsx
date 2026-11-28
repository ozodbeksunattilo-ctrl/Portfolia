import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "./ease";

// Intro screen: counts to 100, then slides away. Parent controls unmount via AnimatePresence.
function Loader({ label, onDone }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = reduce ? 250 : 1500;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) frame = requestAnimationFrame(tick);
      else setTimeout(onDone, reduce ? 0 : 250);
    };
    frame = requestAnimationFrame(tick);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = prev;
    };
  }, [onDone, reduce]);

  return (
    <motion.div
      role="status"
      aria-label={label}
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-ink px-5 py-6 sm:px-10 sm:py-8"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
        <span>Otabek Begmatov</span>
        <span>Frontend Developer</span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <div className="overflow-hidden">
          <motion.p
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="text-[clamp(2.5rem,9vw,8rem)] font-semibold leading-none tracking-[-0.05em]"
          >
            Otabek<span className="text-accent">.</span>
          </motion.p>
        </div>
        <p className="font-mono text-[clamp(2rem,6vw,5rem)] leading-none tabular-nums text-mute">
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
