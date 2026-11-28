import { useLanguage } from "../context/language";
import { aiTools, marqueeRows, toolGroups } from "../data/aiTools";
import SectionHeader from "../Components/ui/SectionHeader";
import BrandLogo from "../Components/ui/BrandLogo";
import { Reveal } from "../Components/ui/Reveal";

function ToolTile({ tool, hidden }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="group/tile relative flex h-28 w-40 shrink-0 items-center justify-center border-r border-line transition-colors duration-500 hover:bg-ink-3 sm:h-36 sm:w-52"
    >
      {/* App-icon tile: every logo in its own official colours (monochrome brands in black) */}
      <span className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-white shadow-[0_10px_30px_-12px_rgb(0_0_0/0.8)] transition-[translate,scale] duration-500 ease-out-expo group-hover/tile:-translate-y-3 group-hover/tile:scale-110 sm:h-16 sm:w-16">
        <BrandLogo src={tool.logo} mono={tool.mono} className="h-8 w-8 text-black sm:h-9 sm:w-9" />
      </span>
      <span className="pointer-events-none absolute inset-x-0 bottom-4 translate-y-2 text-center font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent opacity-0 transition-all duration-500 ease-out-expo group-hover/tile:translate-y-0 group-hover/tile:opacity-100 sm:bottom-6">
        {tool.name}
      </span>
      {!hidden && <span className="sr-only">{tool.name}</span>}
    </li>
  );
}

function MarqueeRow({ ids, reverse, duration }) {
  const tools = ids.map((id) => aiTools[id]);
  // Each track holds the sequence twice so it is always wider than the viewport.
  const seq = [...tools, ...tools];

  return (
    <div className="marquee border-b border-line" data-reverse={reverse || undefined} style={{ "--duration": duration }}>
      {[0, 1].map((copy) => (
        <ul key={copy} className="marquee__track" aria-hidden={copy === 1 || undefined}>
          {seq.map((tool, i) => (
            <ToolTile key={`${tool.name}-${i}`} tool={tool} hidden={copy === 1 || i >= tools.length} />
          ))}
        </ul>
      ))}
    </div>
  );
}

function AITools() {
  const { t } = useLanguage();
  const a = t.ai;

  return (
    <section id="ai" className="relative pt-24 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <SectionHeader
          index="03"
          eyebrow={a.eyebrow}
          title={a.title}
          intro={a.intro}
          titleClassName="uppercase"
        />
      </div>

      <Reveal className="border-t border-line" y={0}>
        <MarqueeRow ids={marqueeRows[0]} duration="55s" />
        <MarqueeRow ids={marqueeRows[1]} duration="48s" reverse />
      </Reveal>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <p className="mt-4 hidden font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim md:block">↑ {a.hint}</p>

        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {toolGroups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.07} className="bg-ink p-6 sm:p-8">
              <h3 className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                {a.groups[group.id]}
                <span className="text-accent">0{gi + 1}</span>
              </h3>
              <ul className="mt-6 space-y-3.5">
                {group.tools.map((id) => (
                  <li key={id} className="group flex items-center gap-3 text-[15px]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-white transition-transform duration-300 group-hover:scale-110">
                      <BrandLogo src={aiTools[id].logo} mono={aiTools[id].mono} className="h-4 w-4 text-black" />
                    </span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">{aiTools[id].name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AITools;
