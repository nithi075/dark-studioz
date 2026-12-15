import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "../../data.js";
import "./Preloader.css";

const KEY = "dsz-preloader-seen";
const seen = () => { try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; } };

// Shown once per browser session, max 1.5s. Click or key press skips it.
export default function Preloader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => !seen());

  useEffect(() => {
    if (!show) { window.__dszPreloaderDone = true; window.dispatchEvent(new Event("dsz:preloader-done")); return; }
    const done = () => { window.__dszPreloaderDone = true; window.dispatchEvent(new Event("dsz:preloader-done")); try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ } setShow(false); };
    const t = setTimeout(done, reduce ? 500 : 1400);
    window.addEventListener("keydown", done, { once: true });
    return () => { clearTimeout(t); window.removeEventListener("keydown", done); };
  }, [show, reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="preloader" role="status" aria-label="Loading" onClick={() => setShow(false)} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
          <motion.img src="/images/logo.png" alt={site.name} width="300" height="98" initial={{ opacity: 0, y: reduce ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} />
          <motion.span className="preloader__line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: reduce ? 0.3 : 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
