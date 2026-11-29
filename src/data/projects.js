const GITHUB = "https://github.com/ozodbeksunattilo-ctrl";

// Facts verified from the live sites and the public repositories.
// Descriptions, categories and roles are translated in src/i18n/* under projects.items[id].
// `repos` is only filled when a real public repository exists.
export const projects = [
  {
    id: "formo",
    name: "Formo",
    url: "https://formo.uz",
    domain: "formo.uz",
    image: "/projects/formo.webp",
    stack: ["React", "Vite", "Tailwind CSS", "Lucide"],
    repos: [{ label: "Formo-landing", href: `${GITHUB}/Formo-landing` }],
  },
  {
    id: "zolvi",
    name: "Zolvi",
    url: "https://zolvi.uz",
    domain: "zolvi.uz",
    image: "/projects/zolvi.webp",
    stack: ["React", "Vite"],
    repos: [],
  },
  {
    id: "educomfort",
    name: "EduComfort",
    url: "https://educomfort.uz",
    domain: "educomfort.uz",
    image: "/projects/educomfort.webp",
    stack: ["React", "Vite", "React Router", "Axios", "i18next"],
    repos: [],
  },
  {
    id: "ustoztop",
    name: "UstozTop",
    url: "https://ustoz-top.vercel.app",
    domain: "ustoz-top.vercel.app",
    image: "/projects/ustoztop.webp",
    stack: ["React", "Vite", "Tailwind CSS", "Express", "TypeScript", "Prisma", "PostgreSQL", "Gemini AI"],
    repos: [{ label: "UstozTop", href: `${GITHUB}/UstozTop` }],
  },
  {
    id: "mahalladosh",
    name: "Mahalladosh",
    url: "https://mahalladosh.uz",
    domain: "mahalladosh.uz",
    image: "/projects/mahalladosh.webp",
    stack: ["React", "Vite", "Next.js", "Express", "PostgreSQL", "Expo"],
    repos: [
      { label: "MahallaStartup", href: `${GITHUB}/MahallaStartup` },
      { label: "Mahalla-landing", href: `${GITHUB}/Mahalla-landing` },
    ],
  },
];
