import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Seo from "../../components/Seo/Seo.jsx";
import { site, seo } from "../../data.js";
import "./NotFound.css";

export default function NotFound() {
  return (
    <section className="nf">
      <Seo {...seo.notFound} noindex />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
        <img src="/images/logo.png" alt={site.name} width="220" height="72" />
        <p className="nf__num" aria-hidden="true">4<span>✦</span>4</p>
        <h1>This frame is missing</h1>
        <p className="nf__text">The page you’re looking for has moved or never existed. Let’s take you back to the stories.</p>
        <div className="btn-row">
          <Link to="/" className="btn">Back to Home</Link>
          <Link to="/portfolio" className="btn btn--ghost">View Portfolio</Link>
        </div>
      </motion.div>
    </section>
  );
}
