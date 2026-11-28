import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useLanguage } from "../context/language";
import SectionHeader from "../Components/ui/SectionHeader";
import { Reveal } from "../Components/ui/Reveal";

function About() {
  const { t } = useLanguage();
  const a = t.about;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const monoY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  return (
    <section id="about" ref={ref} className="relative mx-auto max-w-[1440px] px-5 pt-24 sm:px-10 sm:pt-36">
      <SectionHeader index="02" eyebrow={a.eyebrow} title={a.title} />

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Monogram */}
        <div className="relative hidden lg:col-span-4 lg:block">
          <motion.div style={{ y: monoY }} className="sticky top-28">
            <p
              aria-hidden
              className="text-outline select-none text-[clamp(10rem,19vw,17rem)] font-semibold leading-[0.8] tracking-[-0.08em]"
            >
              O<span className="text-accent [-webkit-text-stroke:0]">.</span>
              <br />B
            </p>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
              Otabek Begmatov
              <br />
              <span className="text-dim">Frontend Developer — {t.hero.location}</span>
            </p>
          </motion.div>
        </div>

        <div className="lg:col-span-8">
          <Reveal as="p" className="text-[clamp(1.6rem,3.2vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.035em]">
            {a.p1}
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-10">
            <Reveal as="p" delay={0.05} className="text-[15px] leading-relaxed text-mute">
              {a.p2}
            </Reveal>
            <Reveal as="p" delay={0.1} className="text-[15px] leading-relaxed text-mute">
              {a.p3}
            </Reveal>
          </div>

          <Reveal className="mt-14 border-l-2 border-accent pl-5 sm:pl-6">
            <p className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] italic leading-[1.1] text-paper">
              {t.hero.manifesto} {t.hero.manifesto2}
            </p>
          </Reveal>

          <dl className="mt-16 grid border-t border-line sm:grid-cols-2">
            {a.blocks.map((block, i) => (
              <Reveal
                key={block.label}
                delay={i * 0.06}
                className={`group border-b border-line py-7 sm:px-0 ${i % 2 === 0 ? "sm:border-r sm:pr-8" : "sm:pl-8"}`}
              >
                <dt className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                  <span className="text-accent">0{i + 1}</span>
                  {block.label}
                </dt>
                <dd className="mt-4 text-[15px] leading-relaxed text-paper/85 transition-transform duration-500 group-hover:translate-x-1">
                  {block.text}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default About;
