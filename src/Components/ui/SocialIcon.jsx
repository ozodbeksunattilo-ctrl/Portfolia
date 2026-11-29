import { SiGithub, SiGmail, SiInstagram, SiTelegram } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { IoCall } from "react-icons/io5";

// Modern app-icon tiles: each brand on its own official background.
const BRANDS = {
  telegram: { icon: SiTelegram, bg: "linear-gradient(180deg, #2AABEE 0%, #229ED9 100%)", fg: "#fff", scale: 0.56 },
  instagram: {
    icon: SiInstagram,
    bg: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
    fg: "#fff",
    scale: 0.54,
  },
  linkedin: { icon: FaLinkedinIn, bg: "#0A66C2", fg: "#fff", scale: 0.52 },
  github: { icon: SiGithub, bg: "linear-gradient(180deg, #2b3137 0%, #161b22 100%)", fg: "#fff", scale: 0.58 },
  email: { icon: SiGmail, bg: "#ffffff", fg: "#EA4335", scale: 0.54 },
  phone: { icon: IoCall, bg: "linear-gradient(180deg, #5BF675 0%, #0CBD2A 100%)", fg: "#fff", scale: 0.54 },
};

function SocialIcon({ id, size = 40, className = "" }) {
  const brand = BRANDS[id];
  if (!brand) return null;
  const Icon = brand.icon;
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-[26%] shadow-[0_8px_20px_-10px_rgb(0_0_0/0.9),inset_0_0_0_1px_rgb(255_255_255/0.08)] ${className}`}
      style={{ width: size, height: size, background: brand.bg, color: brand.fg }}
    >
      <Icon style={{ width: size * brand.scale, height: size * brand.scale }} />
    </span>
  );
}

export default SocialIcon;
