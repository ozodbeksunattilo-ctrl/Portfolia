import { createContext, useState } from "react";

export const LanguageContext = createContext();


export function LanguageProvider({ children }) {

  const [lang, setLang] = useState("UZ");


  const texts = {

    UZ: {
      home: "Bosh sahifa",
      about: "Men haqimda",
      skills: "Ko'nikmalar",
      experience: "Tajriba",
      projects: "Loyihalar",
      contact: "Aloqa",
      talk: "Bog'lanish",

      heroTitle: "Salom, men Frontend Developer",
      heroText: "Zamonaviy va kreativ web saytlar yarataman",

      aboutTitle: "Men haqimda",
      skillsTitle: "Ko'nikmalar",
      projectTitle: "Mening loyihalarim",

      contactTitle: "Bog'lanish"
    },


    EN: {
      home: "Home",
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      talk: "Let's Talk",

      heroTitle: "Hello, I'm Frontend Developer",
      heroText: "I create modern and creative websites",

      aboutTitle: "About Me",
      skillsTitle: "Skills",
      projectTitle: "My Projects",

      contactTitle: "Contact Me"
    },


    RU: {
      home: "Главная",
      about: "Обо мне",
      skills: "Навыки",
      experience: "Опыт",
      projects: "Проекты",
      contact: "Контакты",
      talk: "Связаться",

      heroTitle: "Привет, я Frontend Developer",
      heroText: "Создаю современные сайты",

      aboutTitle: "Обо мне",
      skillsTitle: "Навыки",
      projectTitle: "Мои проекты",

      contactTitle: "Связаться"
    }

  };


  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: texts[lang]
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}