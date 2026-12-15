import { Link } from "react-router-dom";
import { site, navLinks } from "../../data.js";
import "./Footer.css";

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
);
const ig = "M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z";
const wa = "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.27-1.38a9.9 9.9 0 0 0 4.77 1.22c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24s-3.7 8.24-8.24 8.24Z";
const mail = "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.6V17h16V7.6l-8 5.4-8-5.4ZM5.4 7 12 11.5 18.6 7H5.4Z";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div>
          <Link to="/" aria-label={`${site.name} home`}>
            <img className="footer__logo" src="/images/logo-nav.png" alt={`${site.name} logo`} width="220" height="72" loading="lazy" />
          </Link>
          <p className="footer__tag">“ {site.tagline} ”</p>
          <p>
            <strong>Specialties:</strong> Weddings • Events • Portraits • Pre-Wedding &amp; Engagement Shoots • Cinematic Films • Across Tamil Nadu
          </p>
          <p>
            <strong>Locations We Serve:</strong> {site.locations.join(" • ")}
          </p>
        </div>
        <div>
          <h2 className="footer__h">Get in Touch</h2>
          {site.studio && <p>Studio: {site.studio}</p>}
          <p>Phone: <a href={`tel:+${site.whatsapp}`}>{site.phones[0]}</a></p>
          <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>
          <div className="footer__social">
            <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Dark Studioz on Instagram"><Icon d={ig} /></a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Message on WhatsApp"><Icon d={wa} /></a>
            <a href={`mailto:${site.email}`} aria-label="Send an email"><Icon d={mail} /></a>
          </div>
        </div>
        <div>
          <h2 className="footer__h">Explore</h2>
          <p><Link to="/testimonial">Write a Testimonial</Link></p>
          {navLinks.filter((l) => l.to !== "/").map((l) => (
            <p key={l.to}><Link to={l.to}>{l.label}</Link></p>
          ))}
        </div>
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} {site.name}. All Rights Reserved. · <Link to="/privacy">Privacy Policy</Link>{import.meta.env.VITE_PREVIEW && <> · <Link to="/admin">Admin (demo)</Link></>}</p>
    </footer>
  );
}
