import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Picture from "../Picture/Picture.jsx";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import "./Hero.css";

const ease = [0.22, 1, 0.36, 1];

export default function Hero({ image, images, position, eyebrow, title, sub, cta, short }) {
  const ref = useRef(null);
  // a slide is "/images/x.jpg" or { src, pos } where pos is the focal point (CSS object-position), useful for portrait photos on wide banners
  const slides = (images?.length ? images : [{ src: image, pos: position }]).map((x) => (typeof x === "string" ? { src: x } : x));
  const [cur, setCur] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    if (reduce || slides.length < 2) return;
    const t = setInterval(() => setCur((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [reduce, slides.length]);

  return (
    <section ref={ref} className={`hero ${short ? "hero--short" : ""}`}>
      <motion.div className="hero__zoom" initial={{ scale: reduce ? 1 : 1.25 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }}>
        <motion.div className="hero__bg" style={{ y }}>
          {slides.map(({ src, pos }, k) => (
            <div key={src} className={`hero__slide ${k === cur ? "is-on" : ""}`}><Picture src={src} alt="" style={pos ? { objectPosition: pos } : undefined} loading={k === 0 ? "eager" : "lazy"} fetchPriority={k === 0 ? "high" : undefined} /></div>
          ))}
        </motion.div>
      </motion.div>
      <div className="hero__shade" />
      <motion.div className="hero__content" style={{ opacity: fade }}>
        <motion.p className="eyebrow" initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.5, ease }}>{eyebrow}</motion.p>
        <h1 aria-label={title}>
          {title.split(" ").map((w, i) => (
            <span key={i} className="word" aria-hidden>
              <motion.span initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.7 + i * 0.07, ease }}>{w}</motion.span>{" "}
            </span>
          ))}
        </h1>
        <motion.p className="hero__sub" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.5, ease }}>{sub}</motion.p>
        {cta && (
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.7, ease }}>
            <Link to={cta.to} className="btn">{cta.label}</Link>
          </motion.div>
        )}
      </motion.div>
      {!short && <motion.span className="hero__cue" animate={{ y: [0, 14, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />}
    </section>
  );
}
