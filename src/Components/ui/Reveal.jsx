import { motion } from "motion/react";
import { EASE } from "./ease";

const tags = {
  div: motion.div,
  p: motion.p,
  li: motion.li,
  article: motion.article,
  figure: motion.figure,
  span: motion.span,
};

// Fades and lifts its content in once it scrolls into view.
export function Reveal({ as = "div", delay = 0, y = 28, className = "", children, ...rest }) {
  const Tag = tags[as] ?? motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Masked line-by-line heading reveal. `lines` is an array of nodes.
// When `play` is given, it controls the animation instead of scroll position.
export function Lines({ lines, className = "", lineClassName = "", delay = 0, play }) {
  const trigger =
    play === undefined
      ? { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } }
      : { animate: play ? "show" : "hidden" };

  // The trigger sits on the wrapper: the masked lines start outside their clipping
  // box, so observing them directly would never report them as visible.
  return (
    <motion.span className={`block ${className}`} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${lineClassName}`}>
          <motion.span
            className="block"
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: 1.1, ease: EASE, delay: delay + i * 0.09 } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
