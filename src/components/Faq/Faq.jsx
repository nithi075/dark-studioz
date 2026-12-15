import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "../Reveal/Reveal.jsx";
import "./Faq.css";

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((f, i) => (
        <Reveal key={f.q} from={i % 2 ? "right" : "left"} delay={i * 40} className={`faq__item ${open === i ? "is-open" : ""}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{f.q}</span>
            <motion.b animate={{ rotate: open === i ? 135 : 0 }}>+</motion.b>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div className="faq__a" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                <p>{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      ))}
    </div>
  );
}
