import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import "./Cursor.css";

const HOVER = "a, button, [role='button'], select, img, label";

// Desktop-only gold ring. The normal cursor stays, clicks and text selection are never blocked.
export default function Cursor() {
  const reduce = useReducedMotion();
  const [fine, setFine] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!fine || reduce) return;
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); setVisible(true); setHover(!!e.target.closest?.(HOVER)); };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => { window.removeEventListener("mousemove", move); document.removeEventListener("mouseleave", leave); };
  }, [fine, reduce, x, y]);

  if (!fine || reduce) return null;
  return <motion.div className={`cursor ${hover ? "is-hover" : ""}`} style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }} aria-hidden="true" />;
}
