import { SiPython, SiFastapi, SiSqlite, SiVercel, SiTelegram } from "react-icons/si";

// Telegram bots. Add a new bot by appending an object here and its copy to
// src/i18n/* under bots.items[id] ({ name, description, features: [] }).
//
// `username` — the bot's @username without "@". The "Open in Telegram" button
// appears only when it is set; otherwise the card links to the source code.
export const bots = [
  {
    id: "movie-bot",
    username: null,
    repo: "https://github.com/ozodbeksunattilo-ctrl/Telegram-bot",
    stack: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "aiogram 3", icon: SiTelegram, color: "#26A5E4" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "SQLite / Turso", icon: SiSqlite, color: "#4FA6D9" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
    ],
  },
];
