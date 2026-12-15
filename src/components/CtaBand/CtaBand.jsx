import { Link } from "react-router-dom";
import Reveal from "../Reveal/Reveal.jsx";
import CheckDate from "../CheckDate/CheckDate.jsx";
import "./CtaBand.css";

export default function CtaBand() {
  return (
    <section className="cta">
      <Reveal>
        <h2>Planning a Shoot or Celebration in Tamil Nadu?</h2>
        <p>Let’s preserve your story with artful, timeless imagery. Tell us your date and place and we’ll check availability on WhatsApp.</p>
        <CheckDate />
        <Link to="/contact" className="btn btn--ghost">Or send a detailed enquiry</Link>
      </Reveal>
    </section>
  );
}
