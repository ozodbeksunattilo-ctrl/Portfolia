import { useState } from "react";
import { FiArrowUpRight, FiSend, FiCheckCircle, FiAlertTriangle, FiCopy, FiCheck } from "react-icons/fi";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { useLanguage } from "../context/language";
import { profile, socials } from "../data/profile";
import { Lines, Reveal } from "../Components/ui/Reveal";
import Magnetic from "../Components/ui/Magnetic";
import Button from "../Components/ui/Button";

const fieldClass =
  "peer w-full border-0 border-b border-line-strong bg-transparent px-0 pb-3 pt-2 text-[15px] text-paper placeholder:text-dim outline-none transition-colors focus:border-accent";
const labelClass = "block font-mono text-[10.5px] uppercase tracking-[0.18em] text-mute";

function Field({ id, label, textarea, ...props }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <Tag id={id} {...props} className={`${fieldClass} ${textarea ? "resize-none" : ""}`} />
    </div>
  );
}

function Contact() {
  const { t } = useLanguage();
  const c = t.contact;

  const channels = [
    { ...socials.telegram, value: socials.telegram.handle },
    { label: "Email", icon: FaEnvelope, color: "#EA4335", value: profile.email, href: `mailto:${profile.email}` },
    { ...socials.github, value: socials.github.handle },
    { ...socials.linkedin, value: socials.linkedin.handle },
    { ...socials.instagram, value: socials.instagram.handle },
    { label: c.labels.phone, icon: FaPhoneAlt, color: "#34C759", value: profile.phone, href: profile.phoneHref },
  ];

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [copied, setCopied] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setStatus("loading");

    // The bot token lives only on the server (api/contact.js), never in the browser bundle
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, subject: form.subject || c.subjectFallback }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      setStatus("success");
      setForm({ name: "", email: "", subject: "", phone: "", message: "" });
    } catch (err) {
      console.error("Contact form send failed:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden pt-24 sm:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-40 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10">
        <Reveal className="flex items-center justify-between border-t border-line pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
          <span className="flex items-center gap-3">
            <span className="text-accent">(08)</span>
            {c.eyebrow}
          </span>
        </Reveal>

        <h2 className="mt-12 text-[clamp(3rem,10vw,10rem)] font-semibold leading-[0.88] tracking-[-0.06em]">
          <Lines
            lines={[
              c.title1,
              <span className="font-serif font-normal italic tracking-[-0.03em] text-accent">{c.title2}</span>,
            ]}
          />
        </h2>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Channels */}
          <div className="min-w-0 lg:col-span-5">
            <Reveal as="p" className="max-w-sm text-[15px] leading-relaxed text-mute">
              {c.subtitle}
            </Reveal>

            <Reveal delay={0.05} className="mt-10 flex flex-wrap items-center gap-6">
              <Magnetic strength={0.4}>
                <a
                  href={socials.telegram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-36 w-36 flex-col items-center justify-center gap-2 rounded-full bg-accent text-ink transition-colors duration-500 hover:bg-paper sm:h-40 sm:w-40"
                >
                  <FiArrowUpRight className="text-2xl transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em]">{c.write}</span>
                </a>
              </Magnetic>
              <div>
                <a
                  href={`mailto:${profile.email}`}
                  className="block break-all text-lg font-medium tracking-[-0.02em] underline decoration-line-strong underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-xl"
                >
                  {profile.email}
                </a>
                <button
                  onClick={copyEmail}
                  className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mute transition-colors hover:text-paper"
                >
                  {copied ? <FiCheck className="text-accent" aria-hidden /> : <FiCopy aria-hidden />}
                  <span aria-live="polite">{copied ? c.copied : c.copy}</span>
                </button>
              </div>
            </Reveal>

            <ul className="mt-12 border-t border-line">
              {channels.map(({ label, icon: Icon, color, value, href }, i) => (
                <Reveal as="li" key={label} delay={i * 0.04}>
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 border-b border-line py-4"
                  >
                    <Icon aria-hidden style={{ color }} className="shrink-0 text-[17px] transition-transform duration-500 group-hover:scale-110" />
                    <span className="w-24 shrink-0 font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">{label}</span>
                    <span className="min-w-0 flex-1 truncate text-[14px] transition-transform duration-500 group-hover:translate-x-1">
                      {value}
                    </span>
                    <FiArrowUpRight
                      aria-hidden
                      className="shrink-0 text-dim transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* Form */}
          <Reveal delay={0.1} className="min-w-0 lg:col-span-6 lg:col-start-7">
            <div className="border border-line bg-ink-2/70 p-6 backdrop-blur-sm sm:p-10">
              <h3 className="flex items-center justify-between text-2xl font-medium tracking-[-0.03em]">
                {c.formTitle}
                <FiSend aria-hidden className="text-lg text-accent" />
              </h3>

              <form onSubmit={onSubmit} className="mt-10 space-y-8">
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field id="contact-name" name="name" label={c.labels.name} value={form.name} onChange={onChange} placeholder={c.placeholders.name} autoComplete="name" required />
                  <Field id="contact-email" type="email" name="email" label={c.labels.email} value={form.email} onChange={onChange} placeholder={c.placeholders.email} autoComplete="email" required />
                </div>
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field id="contact-subject" name="subject" label={c.labels.subject} value={form.subject} onChange={onChange} placeholder={c.placeholders.subject} />
                  <Field id="contact-phone" type="tel" name="phone" label={c.labels.phone} value={form.phone} onChange={onChange} placeholder={c.placeholders.phone} autoComplete="tel" />
                </div>
                <Field id="contact-message" textarea rows={5} name="message" label={c.labels.message} value={form.message} onChange={onChange} placeholder={c.placeholders.message} required />

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <Button type="submit" icon={FiSend} disabled={status === "loading"} magnetic={false} className="w-full sm:w-auto">
                    {status === "loading" ? c.sending : c.submit}
                  </Button>

                  <div aria-live="polite" className="text-[13px]">
                    {status === "success" && (
                      <p className="flex items-center gap-2 text-accent">
                        <FiCheckCircle aria-hidden /> {c.success}
                      </p>
                    )}
                    {status === "error" && (
                      <p className="flex items-center gap-2 text-red-400">
                        <FiAlertTriangle aria-hidden /> {c.error}
                      </p>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
