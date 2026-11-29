import { aiTools } from "../../data/aiTools";
import BrandLogo from "./BrandLogo";

// Deterministic spread (golden-ratio sequence) so positions are stable between renders
const GOLDEN = 0.618033988749895;
const frac = (n) => n - Math.floor(n);

const items = Object.values(aiTools).map((tool, i) => {
  const a = frac(0.37 + i * GOLDEN);
  const b = frac(0.11 + i * GOLDEN * 1.7);
  return {
    tool,
    left: 4 + a * 88, // %
    top: 6 + b * 86, // %
    size: 26 + Math.round(frac(i * 0.73) * 30), // px
    duration: 22 + Math.round(frac(i * 0.41) * 20), // s
    delay: -Math.round(frac(i * 0.29) * 30), // s, negative so motion is already underway
    path: i % 3, // which drift keyframes to use
    mobile: i % 2 === 0, // only half of them on small screens
  };
});

// Fixed background layer of AI tool logos slowly drifting behind all content.
function AmbientLogos() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {items.map(({ tool, left, top, size, duration, delay, path, mobile }) => (
        <span
          key={tool.name}
          className={`ambient-logo ambient-logo--${path} absolute ${mobile ? "" : "hidden md:block"}`}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        >
          <BrandLogo src={tool.logo} mono={tool.mono} className="h-full w-full text-paper" />
        </span>
      ))}
    </div>
  );
}

export default AmbientLogos;
