import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { addLead } from "../../api/store.js";
import { eventTypes, site } from "../../data.js";
import { local, session } from "../../lib/storage.js";
import "./LeadPopup.css";

const DONE = "dsz-lead-done"; // submitted (never show again on this browser)
const SKIP = "dsz-lead-skip"; // dismissed (not again this session)

// Shown after the logo preloader finishes: name + WhatsApp number + event type.
export default function LeadPopup() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ name: "", whatsapp: "", type: "", _gotcha: "" });
  const [err, setErr] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const first = useRef(null);
  const last = useRef(null);
  const blocked = pathname.startsWith("/admin");

  useEffect(() => {
    if (blocked || local.get(DONE) || session.get(SKIP)) return;
    let t;
    const show = () => { t = setTimeout(() => setOpen(true), 700); };
    if (window.__dszPreloaderDone) show();
    else window.addEventListener("dsz:preloader-done", show, { once: true });
    return () => { clearTimeout(t); window.removeEventListener("dsz:preloader-done", show); };
  }, [blocked]);

  const close = () => { session.set(SKIP, "1"); setOpen(false); };

  useEffect(() => {
    if (!open) return;
    last.current = document.activeElement;
    first.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); last.current?.focus?.(); };
  }, [open]);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    if (f._gotcha) return;
    const er = {};
    if (!f.name.trim()) er.name = "Please enter your name.";
    const digits = f.whatsapp.replace(/\D/g, "");
    if (!/^\+?[\d\s-]+$/.test(f.whatsapp.trim()) || digits.length < 10 || digits.length > 15) er.whatsapp = "Please enter a valid WhatsApp number.";
    if (!f.type) er.type = "Please select an event type.";
    setErr(er);
    if (Object.keys(er).length) return;
    setStatus("sending");
    try {
      await addLead({ name: f.name.trim(), whatsapp: f.whatsapp.trim(), eventType: f.type });
      local.set(DONE, "1");
      setStatus("success");
    } catch { setStatus("error"); }
  };
  const a = (id) => ({ id: `lp-${id}`, "aria-invalid": !!err[id], "aria-describedby": err[id] ? `lp-${id}-err` : undefined });

  return (
    <AnimatePresence>
      {open && !blocked && (
        <motion.div className="lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
          <motion.div className="lead__panel" role="dialog" aria-modal="true" aria-labelledby="lp-title" onClick={(e) => e.stopPropagation()} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            <button className="lead__close" onClick={close} aria-label="Close">×</button>
            <img className="lead__logo" src="/images/logo-nav.png" alt={site.name} width="150" height="49" />
            {status === "success" ? (
              <div role="status" className="lead__done">
                <h2 id="lp-title">Thank you!</h2>
                <p>We’ve received your details and will reach out on WhatsApp soon.</p>
                <button ref={first} className="btn" onClick={() => setOpen(false)}>Continue to website</button>
              </div>
            ) : (
              <form className="form" onSubmit={submit} noValidate>
                <h2 id="lp-title">Let’s plan your shoot</h2>
                <p className="lead__sub">Share a few details and we’ll contact you on WhatsApp.</p>
                <div className="form__field">
                  <label htmlFor="lp-name">Your name *</label>
                  <input {...a("name")} ref={first} value={f.name} onChange={set("name")} autoComplete="name" />
                  {err.name && <small id="lp-name-err" role="alert">{err.name}</small>}
                </div>
                <div className="form__field">
                  <label htmlFor="lp-whatsapp">WhatsApp number *</label>
                  <input {...a("whatsapp")} type="tel" inputMode="tel" placeholder="+91 98765 43210" value={f.whatsapp} onChange={set("whatsapp")} autoComplete="tel" />
                  {err.whatsapp && <small id="lp-whatsapp-err" role="alert">{err.whatsapp}</small>}
                </div>
                <div className="form__field">
                  <label htmlFor="lp-type">What’s the event? *</label>
                  <select {...a("type")} value={f.type} onChange={set("type")}>
                    <option value="">Select event type</option>
                    {eventTypes.map((t) => <option key={t}>{t}</option>)}
                  </select>
                  {err.type && <small id="lp-type-err" role="alert">{err.type}</small>}
                </div>
                <input className="form__hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={f._gotcha} onChange={set("_gotcha")} />
                {status === "error" && <p className="form__error" role="alert">Sorry, we couldn’t save your details. Please try again or message us on WhatsApp.</p>}
                <div className="form__actions">
                  <button className="btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit"}</button>
                  <button ref={last} className="btn btn--ghost lead__later" type="button" onClick={close}>Maybe later</button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
