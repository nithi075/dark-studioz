import Reveal from "../Reveal/Reveal.jsx";
import BlurImage from "../BlurImage/BlurImage.jsx";
import { site, instagramPosts } from "../../data.js";
import "./InstagramGrid.css";

export default function InstagramGrid() {
  if (!instagramPosts.length) return null;
  return (
    <section className="section igrid">
      <Reveal from="down" className="section__head narrow">
        <p className="eyebrow">Instagram</p>
        <h2>Follow <a href={site.instagram} target="_blank" rel="noreferrer">{site.instagramHandle}</a></h2>
      </Reveal>
      <div className="igrid__grid">
        {instagramPosts.map((p, i) => (
          <Reveal key={p.src} from="zoom" delay={i * 60}>
            <a className="igrid__item" href={site.instagram} target="_blank" rel="noreferrer" aria-label={`${p.alt} (opens Instagram)`}>
              <BlurImage fill src={p.src} alt={p.alt} />
              <span className="igrid__hover" aria-hidden="true">✦</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
