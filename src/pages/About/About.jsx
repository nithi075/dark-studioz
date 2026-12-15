import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal.jsx";
import Hero from "../../components/Hero/Hero.jsx";
import BlurImage from "../../components/BlurImage/BlurImage.jsx";
import Ornament from "../../components/Ornament/Ornament.jsx";
import Testimonials from "../../components/Testimonials/Testimonials.jsx";
import CtaBand from "../../components/CtaBand/CtaBand.jsx";
import { aboutStats } from "../../data.js";
import Seo from "../../components/Seo/Seo.jsx";
import { seo } from "../../data.js";
import "./About.css";

export default function About() {
  return (
    <>
      <Seo {...seo.about} path="/about" />
      <Hero
        short
        image="/images/img18.jpg"
        position="50% 40%"
        eyebrow="About Dark Studioz"
        title="The People Behind the Stories"
        sub="Dark Studioz isn’t a one-person operation — every assignment is covered by a small, trusted team who work together the way a family does. Photographers, cinematographers and editors share the same eye for candid, unobtrusive storytelling."
      />

      <section className="section split">
        <Reveal from="left" className="split__img"><BlurImage src="/images/img03.jpg" alt="Woman in a black lace saree against a brick wall" /></Reveal>
        <Reveal from="right" className="split__text" delay={120}>
          <p className="eyebrow">Our Story</p>
          <h2>Crafting Visual Poetry</h2>
          <p>
            <strong>Dark Studioz</strong> is a dedicated collective of photographers and cinematographers who believe every capture has life. We craft cinematic stories across Tamil Nadu.
          </p>
          <p>
            For us, photography is not just about documenting an event; it is about preserving the authentic
            emotions, rich heritage, and candid moments that define your big moments.
          </p>
          <Link to="/contact" className="btn">Talk to us</Link>
        </Reveal>
      </section>

      <Ornament />

      <section className="section section--dark">
        <Reveal from="down" className="section__head narrow">
          <p className="eyebrow">Our Approach</p>
          <h2>Artistry, Authenticity & Emotion</h2>
          <p>
            At Dark Studioz Photography, we specialize in candid photojournalism, event coverage, portraits and visual storytelling. Whether it’s an intimate ceremony, a grand celebration, or a fine-art portrait session, we bring a refined aesthetic and calm presence to every shoot.
          </p>
          <p>
            Our team combines artistic composition with unobtrusive storytelling, ensuring every laugh, tear, and quiet
            touch is preserved naturally — creating timeless heirlooms for generations to come.
          </p>
        </Reveal>
        <div className="stats">
          {aboutStats.map((s, i) => (
            <Reveal key={s.big} from={i % 2 ? "right" : "left"} delay={i * 90} className="stats__item">
              <strong>{s.big}</strong>
              <span>{s.small}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <Testimonials />

      <CtaBand />
    </>
  );
}
