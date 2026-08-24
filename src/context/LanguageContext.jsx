import { createContext, useContext, useState } from "react";

export const LanguageContext = createContext();

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("UZ");

  const texts = {
    UZ: {
      nav: {
        home: "Bosh sahifa",
        about: "Men haqimda",
        skills: "Ko'nikmalar",
        experience: "Tajriba",
        projects: "Loyihalar",
        contact: "Aloqa",
        talk: "Bog'lanish",
      },
      hero: {
        welcome: "Portfoliomga xush kelibsiz",
        roles: [
          "Frontend Developer",
          "React Developer",
          "JavaScript Developer",
          "Tailwind CSS Developer",
        ],
        text: "HTML, CSS, JavaScript, React va Tailwind CSS yordamida chiroyli, zamonaviy va responsive web saytlar yarataman. Maqsadim — tezkor, toza va foydalanuvchiga qulay web tajriba yaratish.",
        viewProjects: "Loyihalarni ko'rish",
        downloadCV: "CV yuklab olish",
      },
      about: {
        eyebrow: "Men haqimda",
        titleLine1: "G'oyalarni Zamonaviy",
        titleLine2: "Saytlarga Aylantiraman",
        greeting: "Assalomu alaykum! Men",
        text: "Frontend dasturchiman. HTML, CSS, JavaScript, React va Tailwind CSS yordamida zamonaviy, tezkor va responsive web ilovalar yarataman. Kod yozish, yangi texnologiyalarni o'rganish va foydalanuvchilar uchun qulay interfeyslar yaratish menga juda yoqadi.",
        cards: [
          { title: "Frontend", text: "Responsive va zamonaviy web saytlar." },
          { title: "Toza Kod", text: "Toza va tushunarli kod yozishga e'tibor beraman." },
          { title: "Tezlik", text: "Tez ishlaydigan va optimallashtirilgan loyihalar." },
          { title: "O'rganish", text: "Har kuni yangi texnologiyalarni o'rganaman." },
        ],
        stats: [
          { value: "20+", label: "Loyihalar" },
          { value: "5+", label: "Texnologiyalar" },
          { value: "100%", label: "Responsive" },
          { value: "24/7", label: "O'rganish" },
        ],
      },
      skills: {
        eyebrow: "Ko'nikmalarim",
        titleLine1: "Foydalanadigan",
        titleLine2: "Texnologiyalar",
        text: "HTML, CSS, JavaScript, React, Tailwind CSS va Git yordamida zamonaviy, tezkor va responsive web ilovalar yarataman.",
      },
      experience: {
        eyebrow: "Yo'lim & Yutuqlarim",
        titleLine1: "Mening Tajribam va",
        titleLine2: "Sertifikatlarim",
        text: "Birinchi HTML sahifamdan zamonaviy React ilovalarigacha bo'lgan o'quv yo'lim hamda erishgan sertifikatlarim.",
        items: [
          {
            year: "2023",
            title: "Frontend O'rganishni Boshladim",
            description:
              "HTML va CSS o'rganishdan frontend sayohatimni boshladim. Birinchi responsive web sahifalarimni yaratdim.",
          },
          {
            year: "2024",
            title: "JavaScript Developer",
            description:
              "ES6+, DOM, API, Async/Await, CRUD amallarini o'rgandim va masala yechish ko'nikmalarimni oshirdim.",
          },
          {
            year: "2025",
            title: "React Developer",
            description:
              "React, React Router, Axios, Tailwind CSS va REST API bilan ishlab, zamonaviy web ilovalar yaratdim.",
          },
          {
            year: "2026",
            title: "Portfolio & Freelance",
            description:
              "Professional portfolio yaratdim va real freelance loyihalar ustida ishlashni boshladim.",
          },
        ],
        certificatesTitle: "Sertifikatlar va Yutuqlar",
        certificatesSubtitle: "Xalqaro va mahalliy musobaqalarda erishgan rasmiy sertifikatlarim",
        certificates: [
          {
            id: "mars-hackathon-2026",
            title: "Mars Hackathon Participant Sertifikati",
            issuer: "Mars IT School & Raqamli Texnologiyalar Vazirligi & IT Park",
            date: "16-Avgust 2026",
            group: "Delete Group",
            certId: "MIS-2026-00258",
            description: "Mars Hackathon Avgust 2026 tanlov-saralash bosqichida 'Delete Group' jamoasi tarkibida faol ishtirok etgani uchun berilgan rasmiy sertifikat.",
            image: "/certificate-mars.jpg",
            badge: "Mars Hackathon 2026"
          }
        ]
      },
      projects: {
        eyebrow: "Loyihalar",
        title: "Mening loyihalarim",
        subtitle: "GitHub'da joylashgan real loyihalarim — har biri turli texnologiyalar bilan yozilgan.",
        viewCode: "Kodni ko'rish",
        items: {
          "skilline-hub": {
            title: "Skilline Hub",
            description: "React va Context API yordamida yaratilgan ko'nikmalarni boshqarish platformasi.",
          },
          "gorm-market-project": {
            title: "GORM Market",
            description: "Go va GORM yordamida yozilgan onlayn market uchun REST API.",
          },
          "weather-project": {
            title: "Weather App",
            description: "Tashqi API orqali real vaqtdagi ob-havo ma'lumotlarini ko'rsatuvchi ilova.",
          },
          "group-project-react": {
            title: "Group Project",
            description: "Jamoa bo'lib React Router yordamida ishlab chiqilgan ko'p sahifali loyiha.",
          },
          "e-food-project": {
            title: "E-Food",
            description: "React va Tailwind CSS bilan yaratilgan ovqat yetkazib berish sayti.",
          },
          "everlane-project": {
            title: "Everlane Clone",
            description: "Everlane uslubidagi zamonaviy e-commerce interfeysi.",
          },
          "quiz-projects": {
            title: "Quiz App",
            description: "JavaScript va useState yordamida yaratilgan interaktiv test ilovasi.",
          },
          "pokemons-project": {
            title: "Pokemon Explorer",
            description: "PokeAPI orqali pokemonlar haqida ma'lumot ko'rsatuvchi React ilovasi.",
          },
          "to-do-list": {
            title: "To-Do List",
            description: "CRUD amallari bilan ishlaydigan vazifalar ro'yxati ilovasi.",
          },
          "portfolia": {
            title: "Portfolia",
            description: "Ko'p tilli (UZ/EN/RU) shaxsiy portfolio sayt, React va Tailwind CSS bilan.",
          },
        },
      },
      contact: {
        eyebrow: "Aloqa",
        title: "Bog'lanish uchun yozing",
        subtitle:
          "Savol, taklif yoki hamkorlik uchun quyidagi kanallardan istaganingiz orqali murojaat qiling.",
        info: {
          telegram: "Telegram",
          instagram: "Instagram",
          email: "Email",
          phone: "Telefon",
          linkedin: "LinkedIn",
          github: "GitHub",
        },
        formTitle: "Xabar yuboring",
        formSubtitle: "Formani to'ldiring — xabaringiz to'g'ridan-to'g'ri Telegram'ga tushadi.",
        labels: {
          name: "Ism",
          email: "Email",
          subject: "Mavzu",
          phone: "Telefon",
          message: "Xabar",
        },
        placeholders: {
          name: "Ismingiz",
          email: "email@example.com",
          subject: "Xabar mavzusi",
          phone: "+998 (--) --- -- --",
          message: "Xabaringizni yozing...",
        },
        subjectFallback: "Mavzu ko'rsatilmagan",
        sending: "Yuborilmoqda...",
        submit: "Yuborish",
        success: "Xabaringiz yuborildi! Tez orada javob beraman.",
        error: "Xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.",
      },
      footer: {
        role: "Frontend Developer",
        specializing: "quyidagi sohalarda mutaxassis:",
        contactTitle: "Aloqa",
        followTitle: "Ijtimoiy tarmoqlar",
        location: "O'zbekiston",
        rights: "Barcha huquqlar himoyalangan.",
        madeWith: "yordamida yaratildi.",
      },
      notFound: {
        title: "Sahifa topilmadi",
        text: "Siz qidirayotgan sahifa topilmadi. Balki u o'chirilgan yoki boshqa manzilga ko'chirilgan.",
        backHome: "Bosh sahifaga qaytish",
      },
    },

    EN: {
      nav: {
        home: "Home",
        about: "About",
        skills: "Skills",
        experience: "Experience",
        projects: "Projects",
        contact: "Contact",
        talk: "Let's Talk",
      },
      hero: {
        welcome: "Welcome To My Portfolio",
        roles: [
          "Frontend Developer",
          "React Developer",
          "JavaScript Developer",
          "Tailwind CSS Developer",
        ],
        text: "I build beautiful, modern and responsive websites using HTML, CSS, JavaScript, React and Tailwind CSS. My goal is to create fast, clean and user-friendly web experiences.",
        viewProjects: "View Projects",
        downloadCV: "Download CV",
      },
      about: {
        eyebrow: "About Me",
        titleLine1: "Turning Ideas Into",
        titleLine2: "Modern Websites",
        greeting: "Hi there! I'm",
        text: "A frontend developer. I build modern, fast and responsive web applications using HTML, CSS, JavaScript, React and Tailwind CSS. I love writing code, learning new technologies and creating friendly interfaces for users.",
        cards: [
          { title: "Frontend", text: "Responsive and modern websites." },
          { title: "Clean Code", text: "I focus on writing clean and readable code." },
          { title: "Performance", text: "Fast and optimized projects." },
          { title: "Learning", text: "I learn new technologies every day." },
        ],
        stats: [
          { value: "20+", label: "Projects" },
          { value: "5+", label: "Technologies" },
          { value: "100%", label: "Responsive" },
          { value: "24/7", label: "Learning" },
        ],
      },
      skills: {
        eyebrow: "My Skills",
        titleLine1: "Technologies I",
        titleLine2: "Use",
        text: "I build modern, fast and responsive web applications using HTML, CSS, JavaScript, React, Tailwind CSS and Git.",
      },
      experience: {
        eyebrow: "Journey & Achievements",
        titleLine1: "My Experience &",
        titleLine2: "Certificates",
        text: "My learning path from the first HTML page to building modern React applications and earned certificates.",
        items: [
          {
            year: "2023",
            title: "Frontend Learning Started",
            description:
              "Started my frontend journey by learning HTML and CSS. Built my first responsive web pages.",
          },
          {
            year: "2024",
            title: "JavaScript Developer",
            description:
              "Learned ES6+, DOM, API, Async/Await, CRUD operations and improved problem solving skills.",
          },
          {
            year: "2025",
            title: "React Developer",
            description:
              "Worked with React, React Router, Axios, Tailwind CSS and REST APIs to build modern applications.",
          },
          {
            year: "2026",
            title: "Portfolio & Freelance",
            description:
              "Created a professional portfolio and started working on real freelance projects.",
          },
        ],
        certificatesTitle: "Certificates & Achievements",
        certificatesSubtitle: "Official certificates achieved from hackathons and competitions",
        certificates: [
          {
            id: "mars-hackathon-2026",
            title: "Mars Hackathon Participant Certificate",
            issuer: "Mars IT School, Ministry of Digital Technologies & IT Park",
            date: "August 16, 2026",
            group: "Delete Group",
            certId: "MIS-2026-00258",
            description: "Official certificate awarded for active participation in Mars Hackathon August 2026 with 'Delete Group' team.",
            image: "/certificate-mars.jpg",
            badge: "Mars Hackathon 2026"
          }
        ]
      },
      projects: {
        eyebrow: "Projects",
        title: "My Projects",
        subtitle: "Real projects hosted on GitHub — each built with a different stack.",
        viewCode: "View Code",
        items: {
          "skilline-hub": {
            title: "Skilline Hub",
            description: "A skills-management platform built with React and Context API.",
          },
          "gorm-market-project": {
            title: "GORM Market",
            description: "A REST API for an online market built with Go and GORM.",
          },
          "weather-project": {
            title: "Weather App",
            description: "An app showing real-time weather data through an external API.",
          },
          "group-project-react": {
            title: "Group Project",
            description: "A multi-page team project built with React Router.",
          },
          "e-food-project": {
            title: "E-Food",
            description: "A food delivery website built with React and Tailwind CSS.",
          },
          "everlane-project": {
            title: "Everlane Clone",
            description: "A modern e-commerce interface inspired by Everlane's style.",
          },
          "quiz-projects": {
            title: "Quiz App",
            description: "An interactive quiz app built with JavaScript and useState.",
          },
          "pokemons-project": {
            title: "Pokemon Explorer",
            description: "A React app showing Pokemon data through the PokeAPI.",
          },
          "to-do-list": {
            title: "To-Do List",
            description: "A task list app with full CRUD functionality.",
          },
          "portfolia": {
            title: "Portfolia",
            description: "A multilingual (UZ/EN/RU) personal portfolio site built with React and Tailwind CSS.",
          },
        },
      },
      contact: {
        eyebrow: "Contact",
        title: "Let's get in touch",
        subtitle:
          "Got a question, an idea, or a project in mind? Reach out through any channel below.",
        info: {
          telegram: "Telegram",
          instagram: "Instagram",
          email: "Email",
          phone: "Phone",
          linkedin: "LinkedIn",
          github: "GitHub",
        },
        formTitle: "Send a message",
        formSubtitle: "Fill in the form — your message goes straight to Telegram.",
        labels: {
          name: "Name",
          email: "Email",
          subject: "Subject",
          phone: "Phone",
          message: "Message",
        },
        placeholders: {
          name: "Your name",
          email: "email@example.com",
          subject: "Message subject",
          phone: "+998 (--) --- -- --",
          message: "Write your message...",
        },
        subjectFallback: "No subject",
        sending: "Sending...",
        submit: "Send Message",
        success: "Your message has been sent! I'll reply soon.",
        error: "Something went wrong. Please try again.",
      },
      footer: {
        role: "Frontend Developer",
        specializing: "specializing in",
        contactTitle: "Contact",
        followTitle: "Follow Me",
        location: "Uzbekistan",
        rights: "All rights reserved.",
        madeWith: "using React & Tailwind CSS.",
      },
      notFound: {
        title: "Page Not Found",
        text: "Oops! The page you're looking for doesn't exist. It may have been removed or moved.",
        backHome: "Back Home",
      },
    },

    RU: {
      nav: {
        home: "Главная",
        about: "Обо мне",
        skills: "Навыки",
        experience: "Опыт",
        projects: "Проекты",
        contact: "Контакты",
        talk: "Связаться",
      },
      hero: {
        welcome: "Добро пожаловать в мое портфолио",
        roles: [
          "Frontend Разработчик",
          "React Разработчик",
          "JavaScript Разработчик",
          "Tailwind CSS Разработчик",
        ],
        text: "Создаю красивые, современные и адаптивные веб-сайты с помощью HTML, CSS, JavaScript, React и Tailwind CSS. Моя цель — быстрый, чистый и удобный веб-опыт.",
        viewProjects: "Смотреть проекты",
        downloadCV: "Скачать резюме",
      },
      about: {
        eyebrow: "Обо мне",
        titleLine1: "Превращаю идеи",
        titleLine2: "В современные сайты",
        greeting: "Здравствуйте! Я",
        text: "Frontend-разработчик. Создаю современные, быстрые и адаптивные веб-приложения с помощью HTML, CSS, JavaScript, React и Tailwind CSS. Мне нравится писать код, изучать новые технологии и создавать удобные интерфейсы для пользователей.",
        cards: [
          { title: "Frontend", text: "Адаптивные и современные сайты." },
          { title: "Чистый код", text: "Уделяю внимание чистому и понятному коду." },
          { title: "Производительность", text: "Быстрые и оптимизированные проекты." },
          { title: "Обучение", text: "Каждый день изучаю новые технологии." },
        ],
        stats: [
          { value: "20+", label: "Проектов" },
          { value: "5+", label: "Технологий" },
          { value: "100%", label: "Адаптивность" },
          { value: "24/7", label: "Обучение" },
        ],
      },
      skills: {
        eyebrow: "Мои навыки",
        titleLine1: "Технологии, которые",
        titleLine2: "я использую",
        text: "Создаю современные, быстрые и адаптивные веб-приложения с помощью HTML, CSS, JavaScript, React, Tailwind CSS и Git.",
      },
      experience: {
        eyebrow: "Путь и Достижения",
        titleLine1: "Мой Опыт и",
        titleLine2: "Сертификаты",
        text: "Мой путь обучения от первой HTML-страницы до современных React-приложений и полученных сертификатов.",
        items: [
          {
            year: "2023",
            title: "Начало пути Frontend",
            description:
              "Начал свой путь с изучения HTML и CSS. Создал первые адаптивные веб-страницы.",
          },
          {
            year: "2024",
            title: "JavaScript Разработчик",
            description:
              "Изучил ES6+, DOM, API, Async/Await, CRUD-операции и улучшил навыки решения задач.",
          },
          {
            year: "2025",
            title: "React Разработчик",
            description:
              "Работал с React, React Router, Axios, Tailwind CSS и REST API для создания современных приложений.",
          },
          {
            year: "2026",
            title: "Портфолио и Фриланс",
            description:
              "Создал профессиональное портфолио и начал работать над реальными фриланс-проектами.",
          },
        ],
        certificatesTitle: "Сертификаты и Достижения",
        certificatesSubtitle: "Официальные сертификаты, полученные на хакатонах и соревнованиях",
        certificates: [
          {
            id: "mars-hackathon-2026",
            title: "Сертификат участника Mars Hackathon",
            issuer: "Mars IT School, Министерство цифровых технологий и IT Park",
            date: "16 Августа 2026",
            group: "Delete Group",
            certId: "MIS-2026-00258",
            description: "Официальный сертификат за активное участие в Mars Hackathon Август 2026 в составе команды 'Delete Group'.",
            image: "/certificate-mars.jpg",
            badge: "Марс Хакатон 2026"
          }
        ]
      },
      projects: {
        eyebrow: "Проекты",
        title: "Мои проекты",
        subtitle: "Реальные проекты на GitHub — каждый написан на своём стеке.",
        viewCode: "Смотреть код",
        items: {
          "skilline-hub": {
            title: "Skilline Hub",
            description: "Платформа управления навыками, созданная на React и Context API.",
          },
          "gorm-market-project": {
            title: "GORM Market",
            description: "REST API для онлайн-магазина, написанный на Go и GORM.",
          },
          "weather-project": {
            title: "Weather App",
            description: "Приложение, показывающее данные о погоде в реальном времени через внешний API.",
          },
          "group-project-react": {
            title: "Group Project",
            description: "Многостраничный командный проект, созданный с React Router.",
          },
          "e-food-project": {
            title: "E-Food",
            description: "Сайт доставки еды, созданный на React и Tailwind CSS.",
          },
          "everlane-project": {
            title: "Everlane Clone",
            description: "Современный интерфейс интернет-магазина в стиле Everlane.",
          },
          "quiz-projects": {
            title: "Quiz App",
            description: "Интерактивное приложение-тест, созданное на JavaScript и useState.",
          },
          "pokemons-project": {
            title: "Pokemon Explorer",
            description: "React-приложение с данными о покемонах через PokeAPI.",
          },
          "to-do-list": {
            title: "To-Do List",
            description: "Приложение списка задач с полным набором CRUD-операций.",
          },
          "portfolia": {
            title: "Portfolia",
            description: "Многоязычный (UZ/EN/RU) персональный сайт-портфолио на React и Tailwind CSS.",
          },
        },
      },
      contact: {
        eyebrow: "Контакты",
        title: "Давайте на связь",
        subtitle: "Есть вопрос, идея или проект? Напишите через любой из каналов ниже.",
        info: {
          telegram: "Telegram",
          instagram: "Instagram",
          email: "Email",
          phone: "Телефон",
          linkedin: "LinkedIn",
          github: "GitHub",
        },
        formTitle: "Отправить сообщение",
        formSubtitle: "Заполните форму — сообщение придёт прямо в Telegram.",
        labels: {
          name: "Имя",
          email: "Email",
          subject: "Тема",
          phone: "Телефон",
          message: "Сообщение",
        },
        placeholders: {
          name: "Ваше имя",
          email: "email@example.com",
          subject: "Тема сообщения",
          phone: "+998 (--) --- -- --",
          message: "Напишите сообщение...",
        },
        subjectFallback: "Без темы",
        sending: "Отправка...",
        submit: "Отправить",
        success: "Сообщение отправлено! Скоро отвечу.",
        error: "Произошла ошибка. Попробуйте еще раз.",
      },
      footer: {
        role: "Frontend Разработчик",
        specializing: "специализируюсь на",
        contactTitle: "Контакты",
        followTitle: "Соцсети",
        location: "Узбекистан",
        rights: "Все права защищены.",
        madeWith: "с помощью React и Tailwind CSS.",
      },
      notFound: {
        title: "Страница не найдена",
        text: "Упс! Страница, которую вы искали, не найдена. Возможно, она была удалена или перемещена.",
        backHome: "На главную",
      },
    },
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: texts[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}