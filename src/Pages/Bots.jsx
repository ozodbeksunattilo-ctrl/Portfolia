import { motion } from "motion/react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { SiTelegram } from "react-icons/si";
import { useLanguage } from "../context/language";
import { bots } from "../data/bots";
import SectionHeader from "../Components/ui/SectionHeader";
import { Reveal } from "../Components/ui/Reveal";
import Button from "../Components/ui/Button";

function BotCard({ bot, copy, b }) {
  const handle = bot.username ? `@${bot.username}` : bot.repo.split("/").pop();

  return (
    <article className="border border-line bg-ink-2">
      <header className="flex items-center gap-5 border-b border-line p-6 sm:p-8">
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] bg-[#26A5E4] text-[26px] text-white">
          <SiTelegram aria-hidden />
          <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 bg-accent" />
        </span>
        <div className="min-w-0">
          <h3 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{copy.name}</h3>
          <p className="mt-1 truncate font-mono text-[12px] text-mute">{handle}</p>
        </div>
      </header>

      <div className="grid gap-10 p-6 sm:p-8 md:grid-cols-5">
        <div className="md:col-span-3">
          <p className="text-[15px] leading-relaxed text-paper/85">{copy.description}</p>
          <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">{b.features}</h4>
          <ol className="mt-4 grid gap-x-6 sm:grid-cols-2">
            {copy.features.map((feature, i) => (
              <li key={feature} className="flex gap-3 border-b border-line py-3 text-[13.5px]">
                <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                {feature}
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col md:col-span-2">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">{b.stack}</h4>
          <ul className="mt-4 space-y-2.5">
            {bot.stack.map(({ name, icon: Icon, color }) => (
              <li key={name} className="flex items-center gap-3 text-[14px]">
                <Icon aria-hidden style={{ color }} className="text-[16px]" />
                {name}
              </li>
            ))}
          </ul>
          <div className="mt-8 md:mt-auto md:pt-8">
            {bot.username ? (
              <Button href={`https://t.me/${bot.username}`} icon={FiArrowUpRight}>
                {b.open}
              </Button>
            ) : (
              <Button href={bot.repo} variant="ghost" icon={FiGithub}>
                {b.source}
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

// Small animated diagram: website form → Bot API → Telegram
function Flow() {
  const nodes = ["Form", "Bot API", "Telegram"];
  return (
    <div aria-hidden className="relative mt-8 flex items-center justify-between">
      <div className="absolute inset-x-6 top-1/2 h-px -translate-y-1/2 bg-line-strong" />
      <motion.span
        className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 bg-accent"
        animate={{ left: ["8%", "90%"] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }}
      />
      {nodes.map((node) => (
        <span key={node} className="relative border border-line-strong bg-ink px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em]">
          {node}
        </span>
      ))}
    </div>
  );
}

function Bots() {
  const { t } = useLanguage();
  const b = t.bots;

  return (
    <section id="bots" className="relative mx-auto max-w-[1440px] px-5 pt-24 sm:px-10 sm:pt-36">
      <SectionHeader index="05" eyebrow={b.eyebrow} title={b.title} intro={b.intro} />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          {bots.map((bot) => (
            <Reveal key={bot.id}>
              <BotCard bot={bot} copy={b.items[bot.id]} b={b} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="lg:col-span-4">
          <h3 className="border-b border-line-strong pb-4 text-xl font-medium tracking-[-0.02em]">{b.automationTitle}</h3>
          {b.automation.map((item) => (
            <div key={item.title} className="border-b border-line py-7">
              <span className="inline-block border border-accent/40 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent">
                {item.tag}
              </span>
              <p className="mt-4 text-lg font-medium tracking-[-0.02em]">{item.title}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-mute">{item.text}</p>
              <Flow />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default Bots;
