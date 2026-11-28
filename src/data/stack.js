import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiReactrouter,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiVite,
  SiFigma,
  SiJson,
  SiAxios,
  SiSqlite,
  SiPython,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { TbApi, TbBrandReact } from "react-icons/tb";

// `color` is the official brand colour, revealed on hover.
// Zustand has no official logo mark, so it is shown with a typographic glyph.
export const stackGroups = [
  {
    id: "frontend",
    items: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#663399" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "React Router", icon: SiReactrouter, color: "#CA4245" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    id: "state",
    items: [
      { name: "Zustand", glyph: "Zs", color: "#C49A6C" },
      { name: "Context API", icon: TbBrandReact, color: "#61DAFB" },
    ],
  },
  {
    id: "tools",
    items: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#EDEBE6" },
      { name: "Vite", icon: SiVite, color: "#9135FF" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "VS Code", icon: VscVscode, color: "#3C99D4" },
    ],
  },
  {
    id: "data",
    items: [
      { name: "REST APIs", icon: TbApi, color: "#FF5B1F" },
      { name: "Axios", icon: SiAxios, color: "#8A5CF5" },
      { name: "JSON Server", icon: SiJson, color: "#EDEBE6" },
      { name: "SQLite", icon: SiSqlite, color: "#4FA6D9" },
      { name: "Python", icon: SiPython, color: "#FFD43B" },
    ],
  },
];
