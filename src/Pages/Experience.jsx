import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useLanguage } from "../context/language";
import SectionHeader from "../Components/ui/SectionHeader";
import { Reveal } from "../Components/ui/Reveal";

// Visual marker per entry type, so education, learning, projects and hackathons read apart
const markers = {
  education: "border border-paper bg-paper",
  growth: "border border-mute",
  projects: "border border-accent",
  hackathon: "border border-accent bg-accent",
};

function Experience() {
  const { t } = useLanguage();
  const j = t.journey;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="journey" className="relative mx-auto max-w-[1440px] px-5 pt-24 sm:px-10 sm:pt-36">
      <SectionHeader index="07" eyebrow={j.eyebrow} title={j.title} intro={j.intro} />

      <Reveal className="mb-10 flex flex-wrap gap-x-7 gap-y-3 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
        {Object.entries(j.types).map(([type, label]) => (
          <span key={type} className="flex items-center gap-2.5">
            <span className={`h-2.5 w-2.5 ${markers[type]}`} />
            {label}
          </span>
        ))}
      </Reveal>

      <ol ref={ref} className="relative">
        <span aria-hidden className="absolute bottom-0 left-[5px] top-0 w-px bg-line md:left-[calc(25%+5px)]" />
        <motion.span
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute bottom-0 left-[5px] top-0 w-px origin-top bg-accent md:left-[calc(25%+5px)]"
        />

        {j.items.map((item, i) => (
          <Reveal
            as="li"
            key={`${item.period}-${item.title}`}
            delay={0.04 * i}
            className="group relative grid gap-2 border-b border-line py-8 pl-9 md:grid-cols-4 md:gap-0 md:pl-0"
          >
            <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-mute md:pr-8 md:pt-1.5 md:text-right">
              {item.period}
            </span>
            <span
              aria-hidden
              className={`absolute left-0 top-[2.35rem] h-[11px] w-[11px] transition-transform duration-500 group-hover:scale-125 md:left-1/4 ${markers[item.type]}`}
            />
            <div className="md:col-span-3 md:grid md:grid-cols-3 md:gap-8 md:pl-12">
              <div className="md:col-span-1">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">{j.types[item.type]}</span>
                <h3 className="mt-1.5 text-xl font-medium leading-snug tracking-[-0.02em] sm:text-2xl">{item.title}</h3>
              </div>
              <p className="mt-2 text-[14.5px] leading-relaxed text-mute md:col-span-2 md:mt-6">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export default Experience;
