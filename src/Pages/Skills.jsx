import { useLanguage } from "../context/language";
import { stackGroups } from "../data/stack";
import SectionHeader from "../Components/ui/SectionHeader";
import { Reveal } from "../Components/ui/Reveal";

function StackItem({ item }) {
  const Icon = item.icon;
  return (
    <li
      style={{ "--brand": item.color }}
      className="group relative flex items-center gap-4 border-b border-line py-4 transition-colors duration-500"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-[19px] text-[var(--brand)] transition-[border-color,scale] duration-500 group-hover:scale-105 group-hover:border-[var(--brand)]">
        {Icon ? <Icon aria-hidden /> : <span className="font-mono text-[12px] font-medium">{item.glyph}</span>}
      </span>
      <span className="text-[15px] transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">{item.name}</span>
      <span
        aria-hidden
        className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-[var(--brand)] transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
      />
    </li>
  );
}

function Skills() {
  const { t } = useLanguage();
  const s = t.stack;

  return (
    <section id="stack" className="relative mx-auto max-w-[1440px] px-5 pt-24 sm:px-10 sm:pt-36">
      <SectionHeader index="04" eyebrow={s.eyebrow} title={s.title} intro={s.intro} />

      <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {stackGroups.map((group, gi) => (
          <Reveal key={group.id} delay={gi * 0.08}>
            <h3 className="flex items-baseline justify-between border-b border-line-strong pb-4">
              <span className="text-xl font-medium tracking-[-0.02em]">{s.groups[group.id]}</span>
              <span className="font-mono text-[11px] text-accent">{String(group.items.length).padStart(2, "0")}</span>
            </h3>
            <ul>
              {group.items.map((item) => (
                <StackItem key={item.name} item={item} />
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Skills;
