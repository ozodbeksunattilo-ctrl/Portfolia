import { useEffect, useState } from "react";
import { LanguageContext, texts } from "./language";

function initialLang() {
  try {
    const saved = localStorage.getItem("lang");
    if (saved && texts[saved]) return saved;
  } catch {
    // storage unavailable — fall back to default
  }
  return "UZ";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // ignore
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: texts[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}
