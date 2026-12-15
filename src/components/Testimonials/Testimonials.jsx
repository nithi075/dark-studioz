import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "../Reveal/Reveal.jsx";
import { getApprovedTestimonials } from "../../api/store.js";
import { testimonials } from "../../data.js";
import "./Testimonials.css";

const DELAY = 6500;

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [live, setLive] = useState([]);
  const reduce = useReducedMotion();

  // Approved testimonials written by visitors replace the placeholders from data.js
  useEffect(() => { getApprovedTestimonials().then((r) => setLive(r || [])).catch(() => {}); }, []);
  const list = live.length ? live.map((x) => ({ couple: x.name, location: [x.location, x.event_type].filter(Boolean).join(" · "), quote: x.message, rating: x.rating })) : testimonials;
  const n = list.length;
  const go = (k) => setI((k + n) % n);

  useEffect(() => {
    if (reduce || paused || n < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), DELAY);
    return () => clearInterval(t);
  }, [reduce, paused, n]);

  if (!n) return null;
  const idx = i % n;
  const t = list[idx];
  const onKey = (e) => {
    if (e.key === "ArrowRight") go(idx + 1);
    if (e.key === "ArrowLeft") go(idx - 1);
  };

  return (
    <section className="section section--dark testi" aria-roledescription="carousel" aria-label="Client testimonials">
      <Reveal from="down" className="section__head narrow">
        <p className="eyebrow">Kind Words</p>
        <h2>Kind Words From Our Clients</h2>
      </Reveal>
      <div className="testi__stage" tabIndex={0} onKeyDown={onKey} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={idx}
            className="testi__item"
            aria-live={paused ? "polite" : "off"}
            initial={{ opacity: 0, x: reduce ? 0 : 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduce ? 0 : -60 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            drag={reduce ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => { if (info.offset.x < -70) go(idx + 1); else if (info.offset.x > 70) go(idx - 1); }}
          >
            {t.photo && <img className="testi__photo" src={t.photo} alt={`${t.couple}`} loading="lazy" width="96" height="96" />}
            <span className="testi__mark" aria-hidden="true">“</span>
            {t.rating > 0 && <span className="testi__stars" role="img" aria-label={`${t.rating} out of 5 stars`}>{"★".repeat(t.rating)}</span>}
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <strong>{t.couple}</strong>
              <span>{t.location}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="testi__dots" role="group" aria-label="Choose testimonial">
        {list.map((_, k) => (
          <button key={k} className={k === idx ? "is-on" : ""} aria-label={`Show testimonial ${k + 1} of ${n}`} aria-current={k === idx} onClick={() => go(k)} />
        ))}
      </div>
      <p className="testi__cta"><Link to="/testimonial" className="btn btn--ghost">Write a testimonial</Link></p>
    </section>
  );
}
