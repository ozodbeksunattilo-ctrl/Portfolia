import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { useLanguage } from "../context/language";
import { projects } from "../data/projects";
import SectionHeader from "../Components/ui/SectionHeader";
import { Reveal } from "../Components/ui/Reveal";
import { EASE } from "../Components/ui/ease";
import Button from "../Components/ui/Button";

function Preview({ project }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);

  return (
    <motion.a
      ref={ref}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.name} — ${project.domain}`}
      initial={{ clipPath: "inset(12% 6% 12% 6%)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.3, ease: EASE }}
      className="group/preview block border border-line bg-ink-2"
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5 font-mono text-[10.5px] text-mute">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-1.5 w-1.5 bg-line-strong" />
          <span className="h-1.5 w-1.5 bg-line-strong" />
          <span className="h-1.5 w-1.5 bg-line-strong transition-colors group-hover/preview:bg-accent" />
        </span>
        <span className="flex-1 truncate text-center tracking-[0.08em]">https://{project.domain}</span>
        <FiArrowUpRight aria-hidden className="transition-transform duration-500 group-hover/preview:-translate-y-0.5 group-hover/preview:translate-x-0.5 group-hover/preview:text-accent" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <motion.img
          src={project.image}
          alt={`${project.name} — ${project.domain}`}
          loading="lazy"
          decoding="async"
          width="1200"
          height="750"
          style={{ y }}
          className="absolute inset-0 h-full w-full scale-[1.07] object-cover object-top grayscale-[35%] transition-[filter,scale] duration-[1.2s] ease-out-expo group-hover/preview:scale-[1.1] group-hover/preview:grayscale-0"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-100 transition-opacity duration-700 group-hover/preview:opacity-0" />
      </div>
    </motion.a>
  );
}

function ProjectRow({ project, index, total, copy, p }) {
  const flip = index % 2 === 1;

  return (
    <article className="border-t border-line py-14 sm:py-20" aria-labelledby={`project-${project.id}`}>
      <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-mute sm:mb-12">
        <span>
          <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span className="text-dim"> / {String(total).padStart(2, "0")}</span>
        </span>
        <span>{copy.category}</span>
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className={`lg:col-span-7 ${flip ? "lg:order-2 lg:col-start-6" : ""}`}>
          <Preview project={project} />
        </div>

        <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1 lg:row-start-1" : ""}`}>
          <Reveal>
            <h3
              id={`project-${project.id}`}
              className="text-[clamp(2.75rem,6vw,5.5rem)] font-semibold leading-[0.9] tracking-[-0.05em]"
            >
              {project.name}
              <span className="text-accent">.</span>
            </h3>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 font-mono text-[12px] tracking-[0.08em] text-mute underline-offset-4 hover:text-accent hover:underline"
            >
              {project.domain} <FiArrowUpRight aria-hidden />
            </a>
          </Reveal>

          <Reveal delay={0.1} as="p" className="mt-7 max-w-md text-[15px] leading-relaxed text-paper/80">
            {copy.description}
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-8 grid grid-cols-[88px_1fr] gap-x-4 gap-y-4 border-t border-line pt-6 text-[13px]">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">{p.role}</dt>
              <dd>{copy.role}</dd>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">{p.stack}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span key={tech} className="border border-line px-2 py-0.5 font-mono text-[11px] text-mute">
                    {tech}
                  </span>
                ))}
              </dd>
            </dl>
          </Reveal>

          <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
            <Button href={project.url} icon={FiArrowUpRight}>
              {p.live}
            </Button>
            {project.repos.map((repo) => (
              <Button key={repo.href} href={repo.href} variant="ghost" icon={FiGithub}>
                {project.repos.length > 1 ? repo.label : p.code}
              </Button>
            ))}
          </Reveal>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const { t } = useLanguage();
  const p = t.projects;

  return (
    <section id="work" className="relative mx-auto max-w-[1440px] px-5 pt-24 sm:px-10 sm:pt-36">
      <SectionHeader
        index="01"
        eyebrow={p.eyebrow}
        title={[p.title1, <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">{p.title2}</span>]}
        intro={p.intro}
      />

      <div className="border-b border-line">
        {projects.map((project, i) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={i}
            total={projects.length}
            copy={p.items[project.id]}
            p={p}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
