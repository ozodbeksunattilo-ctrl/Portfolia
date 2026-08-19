import React, { useState } from "react";
import { FiSend, FiCheckCircle, FiAlertTriangle } from "react-icons/fi";
import {
  FaTelegramPlane,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaGithub,
} from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";


const TELEGRAM_BOT_TOKEN = "8973021431:AAEgp4Z0n5QCkH3dFs9yzUhQHee-hz3XkUM";
const TELEGRAM_CHAT_ID = "6148632963";

function Contact() {
  const { t } = useLanguage();
  const c = t.contact;

  const CONTACT_INFO = [
    {
      icon: FaTelegramPlane,
      label: c.info.telegram,
      value: "@begmatovotabek",
      href: "https://t.me/begmatovotabek",
    },
    {
      icon: FaInstagram,
      label: c.info.instagram,
      value: "@otabek_31.08",
      href: "https://www.instagram.com/otabek_31.08?igsh=MWg1dXF3dzd4YTJndg==",
    },
    {
      icon: FaEnvelope,
      label: c.info.email,
      value: "otabekbegmatov31@gmail.com",
      href: "mailto:otabekbegmatov31@gmail.com",
    },
    {
      icon: FaPhoneAlt,
      label: c.info.phone,
      value: "+998 94 218 16 15",
      href: "tel:+998942181615",
    },
    {
      icon: FaLinkedinIn,
      label: c.info.linkedin,
      value: "otabek-begmatov",
      href: "https://www.linkedin.com/in/otabek-begmatov-249773427",
    },
    {
      icon: FaGithub,
      label: c.info.github,
      value: "ozodbeksunattilo-ctrl",
      href: "https://github.com/ozodbeksunattilo-ctrl",
    },
  ];

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setStatus("loading");

    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      console.error(
        "Telegram bot token/chat id topilmadi. .env faylini loyihaning root papkasiga qo'ying va dev serverni qayta ishga tushiring."
      );
      setStatus("error");
      return;
    }

    const now = new Date();
    const time = now.toLocaleString("en-GB", {
      timeZone: "Asia/Tashkent",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const text =
      `Yangi xabar - Portfolio\n\n` +
      `Ism: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Telefon: ${form.phone || "Kiritilmagan"}\n` +
      `Mavzu: ${form.subject || c.subjectFallback}\n` +
      `Vaqt: ${time} (Tashkent)\n\n` +
      `Xabar:\n${form.message}`;

    // GET so'rov ishlatiladi (JSON POST body emas) — chunki JSON
    // Content-Type sarlavhasi bilan POST so'rov brauzerdan chaqirilganda
    // CORS preflight (OPTIONS) so'rovini talab qiladi va Telegram Bot API
    // buni ko'pincha rad etadi. GET so'rov preflightsiz ishlaydi.
    const url =
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage` +
      `?chat_id=${encodeURIComponent(TELEGRAM_CHAT_ID)}&text=${encodeURIComponent(text)}`;

    try {
      const res = await fetch(url, { method: "GET" });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.description || "Telegram API error");
      }

      setStatus("success");
      setForm({ name: "", email: "", subject: "", phone: "", message: "" });
    } catch (err) {
      console.error("Telegram send failed:", err);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative px-4 sm:px-6 md:px-10 py-20 sm:py-28 md:py-36 max-w-6xl mx-auto bg-[#020617]"
    >
      {/* Eyebrow */}
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
          {c.eyebrow}
        </span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <div className="grid md:grid-cols-[1fr_1.2fr] gap-10 md:gap-14 mt-8">
        {/* Left: info */}
        <div>
          <h2 className="font-black text-3xl sm:text-4xl md:text-5xl leading-tight text-white mb-4">
            {c.title}
          </h2>
          <p className="text-gray-400 leading-relaxed mb-8 sm:mb-10 max-w-sm text-sm sm:text-base">
            {c.subtitle}
          </p>

          <div className="space-y-3">
            {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label}: ${value}`}
                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 hover:border-cyan-400/60 hover:bg-white/10 transition-colors"
              >
                <span className="flex items-center justify-center h-10 w-10 rounded-lg bg-cyan-400/10 text-cyan-400 text-base shrink-0">
                  <Icon />
                </span>
                <span className="flex flex-col overflow-hidden">
                  <span className="font-mono text-[11px] uppercase tracking-wide text-gray-400">
                    {label}
                  </span>
                  <span className="text-white text-sm group-hover:text-cyan-400 transition-colors truncate">
                    {value}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 md:p-8 overflow-hidden shadow-2xl">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-purple-500/15 blur-3xl" />

          <h3 className="relative font-black text-xl sm:text-2xl text-white mb-1">
            {c.formTitle}
          </h3>
          <p className="relative text-gray-400 text-sm mb-6 sm:mb-8">{c.formSubtitle}</p>

          <form onSubmit={onSubmit} className="relative space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-[11px] uppercase tracking-widest text-gray-300 mb-2">
                  {c.labels.name}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder={c.placeholders.name}
                  required
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-sm text-white placeholder:text-gray-400 outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block font-mono text-[11px] uppercase tracking-widest text-gray-300 mb-2">
                  {c.labels.email}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder={c.placeholders.email}
                  required
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-sm text-white placeholder:text-gray-400 outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-subject" className="block font-mono text-[11px] uppercase tracking-widest text-gray-300 mb-2">
                  {c.labels.subject}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={onChange}
                  placeholder={c.placeholders.subject}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-sm text-white placeholder:text-gray-400 outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="block font-mono text-[11px] uppercase tracking-widest text-gray-300 mb-2">
                  {c.labels.phone}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={onChange}
                  placeholder={c.placeholders.phone}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-sm text-white placeholder:text-gray-400 outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block font-mono text-[11px] uppercase tracking-widest text-gray-300 mb-2">
                {c.labels.message}
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={onChange}
                placeholder={c.placeholders.message}
                required
                rows={5}
                className="w-full resize-none rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-sm text-white placeholder:text-gray-400 outline-none focus:border-cyan-400 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full inline-flex items-center justify-center gap-2 bg-cyan-400 text-black font-semibold rounded-xl px-6 py-4 hover:shadow-[0_0_30px_#22d3ee] transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:hover:scale-100"
            >
              {status === "loading" ? (
                c.sending
              ) : (
                <>
                  <FiSend /> {c.submit}
                </>
              )}
            </button>

            {status === "success" && (
              <div className="flex items-center gap-2 text-cyan-400 text-sm font-mono">
                <FiCheckCircle /> {c.success}
              </div>
            )}
            {status === "error" && (
              <div className="flex items-center gap-2 text-red-400 text-sm font-mono">
                <FiAlertTriangle /> {c.error}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;