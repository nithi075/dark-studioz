import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal.jsx";
import Hero from "../../components/Hero/Hero.jsx";
import Marquee from "../../components/Marquee/Marquee.jsx";
import Faq from "../../components/Faq/Faq.jsx";
import BlurImage from "../../components/BlurImage/BlurImage.jsx";
import Ornament from "../../components/Ornament/Ornament.jsx";
import InstagramGrid from "../../components/InstagramGrid/InstagramGrid.jsx";
import Films from "../../components/Films/Films.jsx";
import Testimonials from "../../components/Testimonials/Testimonials.jsx";
import CtaBand from "../../components/CtaBand/CtaBand.jsx";
import { services, stories, homeFaqs, heroSlides } from "../../data.js";
import Seo from "../../components/Seo/Seo.jsx";
import { seo } from "../../data.js";
import "./Home.css";

export default function Home() {
  return (
    <>
      <Seo {...seo.home} path="/" />
      <Hero
        images={heroSlides}
        eyebrow="Timeless Stories Across Tamil Nadu"
        title="Candid Photography & Cinematography by Dark Studioz"
        sub="Capturing Honest Emotions, Heritage & Unscripted Moments"
        cta={{ to: "/contact", label: "Book a Session" }}
      />
      <Marquee />

      <section className="section intro">
        <Reveal from="down" className="intro__text">
          <h2>Welcome to Dark Studioz Photography</h2>
          <p>
            We are a team of photographers and cinematographers specializing in candid, fine-art storytelling for weddings, events and portraits.
          </p>
          <p>
            From grand celebrations and heritage rituals across <strong>Tamil Nadu</strong> to intimate couple sessions in its historic and natural locations, we focus on capturing the authentic emotions, quiet glances, and atmosphere that make your story uniquely yours.
          </p>
        </Reveal>
        <div className="services">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className="services__card">
              <span className="num">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--dark">
        <Reveal from="down" className="section__head">
          <p className="eyebrow">Featured Stories</p>
          <h2>Recent Stories</h2>
        </Reveal>
        <div className="stories">
          {stories.map((s, i) => (
            <Reveal key={s.title} from={i % 2 ? "right" : "left"} delay={i * 90} className="story">
              <Link to={`/portfolio/${s.slug}`}>
                <div className="story__img"><BlurImage fill src={s.img} alt={s.title} /></div>
                <h3>{s.title}</h3>
                <p>{s.tags.join("  ·  ")}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="center"><Link to="/portfolio" className="btn btn--ghost">See more</Link></div>
      </section>

      <section className="section split">
        <Reveal from="left" className="split__img"><BlurImage src="/images/img01.jpg" alt="Woman in a green saree glancing back in golden evening light" /></Reveal>
        <Reveal from="right" className="split__text" delay={120}>
          <p className="eyebrow">Our Approach</p>
          <h2>Storytelling Without Interruption</h2>
          <p>
            Our unobtrusive approach allows you and your family to live completely in the moment while we
            capture the magic as it unfolds. Our team seamlessly handles multi-day, multi-location logistics so you can focus on celebrating.
          </p>
          <Link to="/portfolio" className="btn">View Portfolio</Link>
        </Reveal>
      </section>

      <Ornament />

      <section className="section section--soft">
        <Reveal from="down" className="section__head">
          <p className="eyebrow">Good to know</p>
          <h2>Frequently Asked Questions</h2>
        </Reveal>
        <Faq items={homeFaqs} />
      </section>

      <Films />

      <InstagramGrid />

      <Testimonials />

      <CtaBand />
    </>
  );
}
