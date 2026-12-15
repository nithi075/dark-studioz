import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./Lightbox.css";

export default function Lightbox({ images, index, onClose, onChange }) {
  const open = index !== null;
  const closeRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    if (open) { lastFocus.current = document.activeElement; closeRef.current?.focus(); }
    else if (lastFocus.current) { lastFocus.current.focus?.(); lastFocus.current = null; }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % images.length);
      if (e.key === "ArrowLeft") onChange((index - 1 + images.length) % images.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, index, images.length, onClose, onChange]);

  return (
    <AnimatePresence>
    {open && (
    <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <button ref={closeRef} className="lightbox__close" aria-label="Close" onClick={onClose}>×</button>
      <button className="lightbox__nav lightbox__nav--prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); onChange((index - 1 + images.length) % images.length); }}>‹</button>
      <AnimatePresence mode="wait" initial={false}>
        <motion.img key={index} src={images[index]} alt={`wedding photograph ${index + 1}`} onClick={(e) => e.stopPropagation()} initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }} />
      </AnimatePresence>
      <button className="lightbox__nav lightbox__nav--next" aria-label="Next" onClick={(e) => { e.stopPropagation(); onChange((index + 1) % images.length); }}>›</button>
    </motion.div>
    )}
    </AnimatePresence>
  );
}
