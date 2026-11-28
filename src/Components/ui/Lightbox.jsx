import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiX } from "react-icons/fi";
import { EASE } from "./ease";

// Fullscreen image viewer. Closes on Escape, backdrop click or the close button.
function Lightbox({ item, onClose, closeLabel }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!item) return;
    const lastFocused = document.activeElement;
    const onKey = (e) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      lastFocused?.focus?.();
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[80] flex flex-col bg-ink/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onClose}
        >
          <div className="flex items-center justify-between gap-6 border-b border-line px-5 py-4 sm:px-10">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium sm:text-base">{item.title}</p>
              <p className="truncate font-mono text-[11px] uppercase tracking-[0.16em] text-mute">{item.caption}</p>
            </div>
            <button
              ref={closeRef}
              onClick={onClose}
              className="flex shrink-0 items-center gap-2 border border-line-strong px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors hover:border-accent hover:text-accent"
            >
              {closeLabel} <FiX aria-hidden />
            </button>
          </div>

          <div className="flex flex-1 items-center justify-center overflow-auto p-4 sm:p-10">
            <motion.img
              src={item.image}
              alt={item.title}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="max-h-full w-auto max-w-full object-contain shadow-2xl"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Lightbox;
