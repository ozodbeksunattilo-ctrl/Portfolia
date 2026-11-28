// Renders a brand logo. Full-colour SVGs are shown as-is; monochrome marks
// (`mono`) are tinted with the current text colour through a CSS mask.
function BrandLogo({ src, mono = false, className = "" }) {
  if (!mono) {
    return <img src={src} alt="" aria-hidden draggable="false" className={`inline-block object-contain ${className}`} />;
  }
  return <span aria-hidden className={`brand-mask ${className}`} style={{ "--mask": `url("${src}")` }} />;
}

export default BrandLogo;
