import { useState } from "react";
import Picture from "../Picture/Picture.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import { films } from "../../data.js";
import "./Films.css";

const embed = (f) =>
  f.provider === "vimeo"
    ? `https://player.vimeo.com/video/${f.id}?autoplay=1`
    : `https://www.youtube-nocookie.com/embed/${f.id}?autoplay=1&rel=0`;

function FilmCard({ film }) {
  const [on, setOn] = useState(false);
  const ready = Boolean(film.src || film.id);
  return (
    <figure className="film">
      <div className="film__frame">
        {on ? (
          film.src ? (
            <video src={film.src} poster={film.poster} controls autoPlay playsInline preload="metadata" aria-label={film.title} />
          ) : (
          <iframe src={embed(film)} title={film.title} loading="lazy" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
          )
        ) : (
          <>
            <Picture src={film.poster} alt={`Poster for ${film.title}`} />
            {ready ? (
              <button className="film__play" onClick={() => setOn(true)} aria-label={`Play film: ${film.title}`}>
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
              </button>
            ) : (
              <span className="film__soon">Film coming soon</span>
            )}
          </>
        )}
      </div>
      <figcaption><strong>{film.title}</strong><span>{film.subtitle}</span></figcaption>
    </figure>
  );
}

export default function Films() {
  if (!films.length) return null;
  return (
    <section className="section section--dark films" id="films">
      <Reveal from="down" className="section__head narrow">
        <p className="eyebrow">Cinematic Films</p>
        <h2>Stories In Motion</h2>
        <p>Documentary-style films that keep every sound and sentiment.</p>
      </Reveal>
      <div className="films__grid">
        {films.map((f, i) => (
          <Reveal key={f.title + i} delay={i * 90}><FilmCard film={f} /></Reveal>
        ))}
      </div>
    </section>
  );
}
