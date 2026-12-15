import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { site, navLinks } from "../../data.js";
import "./Navbar.css";

const MLink = motion.create(NavLink);

const links = navLinks;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  // Pages that start with a full-screen photo keep a transparent navbar; every other page needs a solid one so logo and menu stay visible.
  const hasHero = pathname === "/" || pathname === "/about" || pathname.startsWith("/portfolio/");
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header initial={{ y: -110 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className={`nav ${scrolled || open || !hasHero ? "nav--solid" : ""}`}>
      <Link to="/" className="nav__brand">
        <picture>
          {!import.meta.env.VITE_PREVIEW && <source srcSet="/images/logo-nav.webp" type="image/webp" />}
          <img src="/images/logo-nav.png" alt={`${site.name} logo`} width="190" height="62" />
        </picture>
      </Link>
      <button className="nav__toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <i /><i />
      </button>
      <nav aria-label="Main" className={`nav__links ${open ? "is-open" : ""}`}>
        {links.map((l, i) => (
          <MLink key={l.to} to={l.to} end={l.to === "/"} initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.09, duration: 0.6 }}>
            {l.label}
          </MLink>
        ))}
      </nav>
    </motion.header>
  );
}
