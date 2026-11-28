import Magnetic from "./Magnetic";

const variants = {
  primary: "bg-accent text-ink border-accent",
  ghost: "bg-transparent text-paper border-line-strong hover:border-paper",
};

const fills = {
  primary: "bg-paper",
  ghost: "bg-paper",
};

// Square, editorial button with a fill sweep on hover. Renders <a> when `href` is set.
function Button({ href, variant = "primary", icon: Icon, children, className = "", magnetic = true, ...rest }) {
  const isExternal = href && /^https?:/.test(href);
  const Tag = href ? "a" : "button";
  const linkProps = href
    ? { href, ...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {}) }
    : { type: rest.type ?? "button" };

  const el = (
    <Tag
      {...linkProps}
      {...rest}
      className={`group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden border px-6 py-4 font-mono text-[12px] uppercase tracking-[0.16em] transition-colors duration-500 hover:text-ink disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-full transition-transform duration-500 ease-out-expo group-hover/btn:translate-y-0 ${fills[variant]}`}
      />
      <span className="relative">{children}</span>
      {Icon && (
        <Icon className="relative shrink-0 text-[14px] transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
      )}
    </Tag>
  );

  return magnetic ? <Magnetic strength={0.2}>{el}</Magnetic> : el;
}

export default Button;
