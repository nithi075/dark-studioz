import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal.jsx";
import Hero from "../../components/Hero/Hero.jsx";
import BlurImage from "../../components/BlurImage/BlurImage.jsx";
import Lightbox from "../../components/Lightbox/Lightbox.jsx";
import CtaBand from "../../components/CtaBand/CtaBand.jsx";
import { stories } from "../../data.js";
import Seo from "../../components/Seo/Seo.jsx";
import "./Story.css";

export default function Story() {
  const { slug } = useParams();
  const [active, setActive] = useState(null);
  const i = stories.findIndex((s) => s.slug === slug);

  if (i < 0) {
    return (
      <>
      <Seo title="Story not found" description="This story could not be found." noindex />
      <section className="page-head">
        <p className="eyebrow">Story not found</p>
        <h1>We couldn’t find that story</h1>
        <p>The link may be old or mistyped.</p>
        <div className="btn-row"><Link to="/portfolio" className="btn">Back to Portfolio</Link></div>
      </section>
      </>
    );
  }

  const s = stories[i];
  const prev = stories[(i - 1 + stories.length) % stories.length];
  const next = stories[(i + 1) % stories.length];
  const photos = [s.img, ...s.gallery];
  const meta = [["Couple", s.couple], ["Location", s.location], ["Date", s.date]].filter(([, v]) => v);

  return (
    <>
      <Seo title={s.title} description={s.story} path={`/portfolio/${s.slug}`} image={s.img} />
      <Hero image={s.img} position={s.heroPos} eyebrow={s.location} title={s.couple || s.title} sub={s.couple ? s.title : s.tags.join("  ·  ")} />

      <section className="section story-intro">
        <Reveal from="down">
          <dl className="story-meta">
            {meta.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
          <p className="story-text">{s.story}</p>
        </Reveal>
      </section>

      <section className="sgal" aria-label={`Photographs from ${s.title}`}>
        {photos.map((src, k) => (
          <Reveal key={src} from="zoom" className="sgal__item" delay={(k % 3) * 70}>
            <button onClick={() => setActive(k)} aria-label={`Open photograph ${k + 1}`}>
              <BlurImage src={src} alt={`${s.title}, photograph ${k + 1}`} />
            </button>
          </Reveal>
        ))}
      </section>

      <nav className="story-nav" aria-label="More stories">
        <Link to={`/portfolio/${prev.slug}`}><small>← Previous story</small><span>{prev.title}</span></Link>
        <Link to={`/portfolio/${next.slug}`}><small>Next story →</small><span>{next.title}</span></Link>
      </nav>

      <Lightbox images={photos} index={active} onClose={() => setActive(null)} onChange={setActive} />
      <CtaBand />
    </>
  );
}
