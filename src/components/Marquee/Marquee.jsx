import { motion } from "framer-motion";
import { site } from "../../data.js";
import "./Marquee.css";

export default function Marquee() {
  const base = [...site.locations, "Weddings", "Portraits", "Candid Stories", "Cinematic Films"];
  const items = [...base, ...base];
  return (
    <div className="marquee" aria-hidden>
      <motion.div className="marquee__track" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 32, ease: "linear", repeat: Infinity }}>
        {items.map((t, i) => <span key={i}>{t}<i>✦</i></span>)}
      </motion.div>
    </div>
  );
}
