import { FaGithub, FaTelegramPlane, FaLinkedinIn, FaInstagram } from "react-icons/fa";

// Language-neutral personal data. Translatable copy lives in src/i18n/*.
export const profile = {
  name: "Otabek Begmatov",
  email: "otabekbegmatov31@gmail.com",
  phone: "+998 94 218 16 15",
  phoneHref: "tel:+998942181615",

  // Put your CV into /public and set the path here, e.g. "/Otabek-Begmatov-CV.pdf".
  // The "Download CV" button is rendered only when this is set.
  cv: null,
};

export const socials = {
  github: {
    label: "GitHub",
    handle: "ozodbeksunattilo-ctrl",
    href: "https://github.com/ozodbeksunattilo-ctrl",
    icon: FaGithub,
    color: "#FFFFFF",
  },
  telegram: {
    label: "Telegram",
    handle: "@begmatovotabek",
    href: "https://t.me/begmatovotabek",
    icon: FaTelegramPlane,
    color: "#26A5E4",
  },
  linkedin: {
    label: "LinkedIn",
    handle: "otabek-begmatov",
    href: "https://www.linkedin.com/in/otabek-begmatov-249773427",
    icon: FaLinkedinIn,
    color: "#0A66C2",
  },
  instagram: {
    label: "Instagram",
    handle: "@otabekbegmatovv",
    href: "https://www.instagram.com/otabekbegmatovv",
    icon: FaInstagram,
    color: "#E4405F",
  },
};
