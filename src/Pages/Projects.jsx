import React from "react";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";

const GITHUB_USER = "ozodbeksunattilo-ctrl";

const PROJECTS = [
  { key: "skilline-hub", repo: "Skilline-Hub", tags: ["React", "Context API", "Tailwind"] },
  { key: "gorm-market-project", repo: "gorm-market-project", tags: ["Go", "GORM", "REST API"] },
  { key: "weather-project", repo: "Weather-project", tags: ["React", "API"] },
  { key: "group-project-react", repo: "Group-project-react", tags: ["React", "React Router", "Team"] },
  { key: "e-food-project", repo: "E-Food-project", tags: ["React", "Tailwind"] },
  { key: "everlane-project", repo: "everlane-project", tags: ["React", "E-commerce UI"] },
  { key: "quiz-projects", repo: "quiz-projects", tags: ["JavaScript", "useState"] },
  { key: "pokemons-project", repo: "Pokemons-project", tags: ["React", "PokeAPI"] },
  { key: "to-do-list", repo: "to-do-list", tags: ["JavaScript", "CRUD"] },
  { key: "portfolia", repo: "Portfolia", tags: ["React", "i18n", "Tailwind"] },
];

function Projects() {
  const { t } = useLanguage();
  const p = t.projects;

  return (
    <section
      id="projects"
      className="relative px-4 sm:px-6 md:px-10 py-20 sm:py-28 md:py-36 max-w-6xl mx-auto bg-[#020617]"
    >
      {/* background glow */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-cyan-500/10 blur-3xl rounded-full top-20 left-10 pointer-events-none"></div>
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-purple-500/10 blur-3xl rounded-full bottom-20 right-10 pointer-events-none"></div>

      {/* Eyebrow */}
      <div className="relative flex items-center gap-3 mb-4">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
          {p.eyebrow}
        </span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <h2 className="relative font-black text-3xl sm:text-4xl md:text-5xl leading-tight text-white mb-4">
        {p.title}
      </h2>
      <p className="relative text-gray-400 max-w-xl mb-10 sm:mb-12 text-sm sm:text-base">
        {p.subtitle}
      </p>

      <div className="relative grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.map(({ key, repo, tags }) => {
          const item = p.items[key];
          if (!item) return null;
          return (
            <a
              key={key}
              href={`https://github.com/${GITHUB_USER}/${repo}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.title} - ${p.viewCode}`}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 overflow-hidden hover:border-cyan-400/50 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="font-bold text-lg text-white leading-snug">{item.title}</h3>
                <FiArrowUpRight className="shrink-0 text-gray-400 group-hover:text-cyan-400 transition-colors mt-1" />
              </div>

              <p className="text-gray-300 text-sm leading-relaxed flex-1">{item.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] uppercase tracking-wide text-cyan-300 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-gray-400 group-hover:text-cyan-400 transition-colors">
                <FiGithub /> {p.viewCode}
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;