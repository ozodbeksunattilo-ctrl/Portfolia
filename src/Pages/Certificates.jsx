import { useCallback, useState } from "react";
import { FiMaximize2 } from "react-icons/fi";
import { useLanguage } from "../context/language";
import { certificates } from "../data/certificates";
import SectionHeader from "../Components/ui/SectionHeader";
import { Reveal } from "../Components/ui/Reveal";
import Lightbox from "../Components/ui/Lightbox";

function CertificatePreview({ cert, copy, c, onOpen }) {
  if (cert.image) {
    return (
      <button
        onClick={onOpen}
        aria-label={`${c.view}: ${copy.title}`}
        className="group/cert relative block aspect-[1.414] w-full overflow-hidden border border-line bg-paper"
      >
        <img
          src={cert.image}
          alt={copy.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover/cert:scale-[1.04]"
        />
        <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover/cert:bg-ink/25" />
        <span className="absolute bottom-4 right-4 flex items-center gap-2 bg-ink px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] opacity-0 transition-all duration-500 group-hover/cert:opacity-100 group-focus-visible/cert:opacity-100 max-md:opacity-100">
          <FiMaximize2 aria-hidden /> {c.view}
        </span>
      </button>
    );
  }

  // No image connected yet: a typographic panel built only from verified details
  return (
    <div className="grid-lines relative flex aspect-[1.414] w-full flex-col justify-between overflow-hidden border border-line bg-ink-2 p-6 sm:p-8">
      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-mute">{cert.issuer}</span>
      <div>
        <p className="text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
          {cert.event}
        </p>
        <p className="mt-3 font-serif text-xl italic text-accent">{cert.holder}</p>
      </div>
      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">{c.pending}</span>
    </div>
  );
}

function Certificates() {
  const { t } = useLanguage();
  const c = t.certificates;
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="awards" className="relative mx-auto max-w-[1440px] px-5 pt-24 sm:px-10 sm:pt-36">
      <SectionHeader index="06" eyebrow={c.eyebrow} title={c.title} intro={c.intro} />

      <div className="grid gap-16 lg:grid-cols-2 lg:gap-10">
        {certificates.map((cert, i) => {
          const copy = c.items[cert.id];
          const details = [
            [c.issuer, cert.issuer],
            [c.date, cert.date],
            [c.team, cert.team],
            [c.project, cert.project],
            [c.holder, cert.holder],
            [c.id, cert.certId],
          ].filter(([, value]) => value);

          return (
            <Reveal as="article" key={cert.id} delay={i * 0.1} className={i === 1 ? "lg:mt-24" : ""}>
              <CertificatePreview
                cert={cert}
                copy={copy}
                c={c}
                onOpen={() => setOpen({ title: copy.title, caption: `${cert.issuer} — ${cert.date}`, image: cert.image })}
              />

              <div className="mt-7 flex items-start justify-between gap-6">
                <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">{copy.title}</h3>
                <span className="shrink-0 border border-accent/40 px-2 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent">
                  {copy.badge}
                </span>
              </div>
              <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-mute">{copy.description}</p>

              <dl className="mt-7 grid grid-cols-2 border-t border-line sm:grid-cols-3">
                {details.map(([label, value]) => (
                  <div key={label} className="border-b border-line py-4 pr-4">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">{label}</dt>
                    <dd className="mt-1.5 text-[14px]">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          );
        })}
      </div>

      <Lightbox item={open} onClose={close} closeLabel={t.lightbox.close} />
    </section>
  );
}

export default Certificates;
