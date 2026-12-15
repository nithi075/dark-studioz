import { motion, useReducedMotion } from "framer-motion";

const offsets = {
  up: { y: 70 }, down: { y: -60 }, left: { x: -90 }, right: { x: 90 }, zoom: { scale: 0.92, y: 40 },
};

export default function Reveal({ children, className = "", from = "up", delay = 0, duration = 0.9, as = "div", ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
