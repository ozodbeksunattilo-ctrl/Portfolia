import { Lines, Reveal } from "./Reveal";

// Editorial section opener: hairline, index + eyebrow, oversized title, short intro.
function SectionHeader({ index, eyebrow, title, intro, titleClassName = "" }) {
  return (
    <header className="mb-14 sm:mb-20">
      <Reveal className="flex items-center justify-between gap-6 border-t border-line pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
        <span className="flex items-center gap-3">
          <span className="text-accent">({index})</span>
          {eyebrow}
        </span>
        <span aria-hidden className="hidden sm:block">Otabek Begmatov — {new Date().getFullYear()}</span>
      </Reveal>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2
          className={`text-[clamp(2.1rem,7vw,6.5rem)] font-semibold [overflow-wrap:anywhere] [hyphens:auto] leading-[0.92] tracking-[-0.04em] lg:col-span-8 ${titleClassName}`}
        >
          <Lines lines={Array.isArray(title) ? title : [title]} />
        </h2>
        {intro && (
          <Reveal delay={0.15} as="p" className="max-w-md text-[15px] leading-relaxed text-mute lg:col-span-4 lg:pb-3">
            {intro}
          </Reveal>
        )}
      </div>
    </header>
  );
}

export default SectionHeader;
