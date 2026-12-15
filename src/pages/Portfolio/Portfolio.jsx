import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Lightbox from "../../components/Lightbox/Lightbox.jsx";
import BlurImage from "../../components/BlurImage/BlurImage.jsx";
import Films from "../../components/Films/Films.jsx";
import CtaBand from "../../components/CtaBand/CtaBand.jsx";
import { useColumns, distribute } from "../../lib/masonry.js";
import { portfolioItems, portfolioCategories, stories } from "../../data.js";
import Seo from "../../components/Seo/Seo.jsx";
import { seo } from "../../data.js";
import "./Portfolio.css";

export default function Portfolio() {
  const [cat, setCat] = useState("All");
  const [active, setActive] = useState(null);
  const nCols = useColumns({ 560: 2, 1000: 3 }, 4);
  const shown = cat === "All" ? portfolioItems : portfolioItems.filter((p) => p.category === cat);

  return (
    <>
      <Seo {...seo.portfolio} path="/portfolio" />
      <section className="page-head">
        <p className="eyebrow">Portfolio</p>
        <h1>Honest Emotions, Heritage & Unscripted Moments</h1>
        <p>Choose a category, then tap any photograph to view it larger.</p>
      </section>

      <div className="pfilter" role="group" aria-label="Filter photographs by category">
        {portfolioCategories.map((c) => (
          <button key={c} className={c === cat ? "is-on" : ""} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>

      <section className="pgrid" aria-live="polite">
        {distribute(shown, nCols).map((col, ci) => (
          <div className="pgrid__col" key={ci}>
            <AnimatePresence mode="popLayout" initial={false}>
              {col.map((p) => (
                <motion.div key={p.src} layout className="pgrid__item" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                  <button onClick={() => setActive(shown.indexOf(p))} aria-label={`Open photograph: ${p.alt}`}>
                    <BlurImage src={p.src} alt={p.alt} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ))}
        {!shown.length && <p className="pgrid__empty">No photographs in this category yet.</p>}
      </section>

      <section className="section section--soft">
        <div className="section__head narrow">
          <p className="eyebrow">Full Stories</p>
          <h2>Read The Stories</h2>
        </div>
        <div className="pstories">
          {stories.map((s) => (
            <Link key={s.slug} to={`/portfolio/${s.slug}`} className="pstories__card">
              <div><BlurImage fill src={s.img} alt={s.title} /></div>
              <h3>{s.title}</h3>
              <p>{s.location}</p>
            </Link>
          ))}
        </div>
      </section>

      <Films />
      <Lightbox images={shown.map((p) => p.src)} index={active} onClose={() => setActive(null)} onChange={setActive} />
      <CtaBand />
    </>
  );
}
