import Picture from "../../components/Picture/Picture.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import Faq from "../../components/Faq/Faq.jsx";
import { site, packages, included, addOns, quoteDetails, packageFaqs } from "../../data.js";
import Seo from "../../components/Seo/Seo.jsx";
import { seo } from "../../data.js";
import "./Packages.css";

const List = ({ items }) => (
  <ul className="ticks">
    {items.map((t) => <li key={t}>{t}</li>)}
  </ul>
);

export default function Packages() {
  return (
    <>
      <Seo {...seo.packages} path="/packages" />
      <section className="page-head">
        <p className="eyebrow">Packages</p>
        <h1>Photography & Film Packages</h1>
        <p>
          Every event is different — so we don’t believe in fixed, one-size-fits-all packages. Instead, we build
          coverage around your celebration: the number of events, guests, locations, and moments that matter most to you.
        </p>
      </section>

      <section className="section packs">
        <div className="packs__photos">
          <Reveal from="left"><Picture src="/images/img19.jpg" alt="Bride in a pink saree and sparkling jewellery" /></Reveal>
          <Reveal from="up"><Picture src="/images/img17.jpg" alt="Eyes framed by a gold maang tikka" /></Reveal>
          <Reveal from="right"><Picture src="/images/img14.jpg" alt="Newly married couple sitting close in garlands" /></Reveal>
        </div>
        <div className="pkgs">
          {packages.map((p, i) => (
            <Reveal key={p.name} delay={i * 90} className={`pkg ${p.popular ? "pkg--popular" : ""}`}>
              {p.popular && <span className="pkg__badge">Most Popular</span>}
              <h3>{p.name}</h3>
              <p className="pkg__price"><small>Starting from</small>{p.startingFrom || "Price on request"}</p>
              <p className="pkg__sum">{p.summary}</p>
              <List items={p.features} />
              <a className="btn" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi ${site.name}, I’m interested in the ${p.name} package.`)}`} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
            </Reveal>
          ))}
        </div>
        <div className="packs__cols">
          <Reveal from="left" className="card">
            <h3>What’s Typically Included</h3>
            <List items={included} />
          </Reveal>
          <Reveal from="right" className="card" delay={100}>
            <h3>What You Can Add</h3>
            <List items={addOns} />
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <Reveal from="down" className="section__head narrow">
          <p className="eyebrow">Pricing</p>
          <h2>How Pricing Works</h2>
          <p>
            Because every event differs in scale, location, and the number of events involved, we don’t quote a fixed
            price upfront — packages are built around your specific celebration. Share a few details with us and we’ll put
            together a personalised quote:
          </p>
          <List items={quoteDetails} />
          <div className="btn-row">
            <a className="btn" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Dark Studioz, I'd like a quote for my event.")}`} target="_blank" rel="noreferrer">Let’s Talk</a>
            <a className="btn btn--ghost" href={`mailto:${site.email}`}>Mail us</a>
          </div>
        </Reveal>
      </section>

      <section className="section section--soft">
        <Reveal from="down" className="section__head">
          <p className="eyebrow">Questions</p>
          <h2>Packages FAQ</h2>
        </Reveal>
        <Faq items={packageFaqs} />
      </section>
    </>
  );
}
