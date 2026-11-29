import { FiArrowUp } from "react-icons/fi";
import { useLanguage } from "../context/language";
import { socials } from "../data/profile";
import { Reveal } from "./ui/Reveal";
import Magnetic from "./ui/Magnetic";
import SocialIcon from "./ui/SocialIcon";

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative mt-28 overflow-hidden border-t border-line sm:mt-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="flex flex-col gap-10 py-12 sm:flex-row sm:items-start sm:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-4 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
            {Object.values(socials).map(({ id, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 transition-colors hover:text-paper"
                >
                  <SocialIcon id={id} size={30} className="transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <Magnetic strength={0.3}>
            <a
              href="#home"
              className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-mute transition-colors hover:text-paper"
            >
              {t.footer.top}
              <span className="flex h-10 w-10 items-center justify-center border border-line-strong transition-colors group-hover:border-accent group-hover:text-accent">
                <FiArrowUp aria-hidden className="transition-transform duration-500 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </Magnetic>
        </div>

        <Reveal y={60}>
          <p
            aria-hidden
            className="select-none whitespace-nowrap text-center text-[clamp(2rem,9.3vw,9.75rem)] font-semibold uppercase leading-[0.8] tracking-[-0.065em]"
          >
            Otabek <span className="text-outline">Begmatov</span>
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3 border-t border-line py-6 font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} Otabek Begmatov. {t.footer.rights}
          </span>
          <span>{t.footer.built}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
