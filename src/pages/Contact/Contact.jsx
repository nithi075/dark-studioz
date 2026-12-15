import { useState } from "react";
import Reveal from "../../components/Reveal/Reveal.jsx";
import { site, eventTypes } from "../../data.js";
import Seo from "../../components/Seo/Seo.jsx";
import { seo } from "../../data.js";
import "./Contact.css";

const empty = { name: "", email: "", phone: "", type: eventTypes[0], date: "", place: "", note: "", _gotcha: "" };

function validate(f) {
  const e = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!f.email.trim()) e.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Please enter a valid email address.";
  if (f.phone.trim() && !/^\+?[\d\s-]{8,16}$/.test(f.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (!f.date) e.date = "Please choose your event date.";
  if (!f.place.trim()) e.place = "Please enter the event location.";
  return e;
}

// defined outside Contact so inputs keep focus while typing
const Field = ({ id, label, error, children }) => (
  <div className="form__field">
    <label htmlFor={id}>{label}</label>
    {children}
    {error && <small id={`${id}-err`} role="alert">{error}</small>}
  </div>
);

export default function Contact() {
  const [f, setF] = useState(empty);
  const [err, setErr] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const msg = `Hi ${site.name}! I'm ${f.name}.
Event: ${f.type}
Date: ${f.date}
Location: ${f.place}${f.phone ? `\nPhone: ${f.phone}` : ""}${f.note ? `\nNotes: ${f.note}` : ""}`;

  const check = () => { const e = validate(f); setErr(e); return !Object.keys(e).length; };

  const sendEmail = async (ev) => {
    ev.preventDefault();
    if (f._gotcha) return;
    if (!check()) return;
    if (!site.formspreeEndpoint) { setStatus("error"); return; }
    setStatus("sending");
    try {
      const res = await fetch(site.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: f.name, email: f.email, phone: f.phone, eventType: f.type, date: f.date, location: f.place, message: f.note }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success"); setF(empty);
    } catch {
      setStatus("error");
    }
  };

  const sendWhatsApp = () => {
    if (!check()) return;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  const today = new Date().toISOString().slice(0, 10);
  const a = (id) => ({ id, "aria-invalid": !!err[id], "aria-describedby": err[id] ? `${id}-err` : undefined });

  return (
    <>
      <Seo {...seo.contact} path="/contact" />
      <section className="page-head">
        <p className="eyebrow">Contact</p>
        <h1>Let’s Preserve Your Story</h1>
        <p>Share your date and location. Send it by email, or the fastest way, WhatsApp, and we’ll reply with availability and details.</p>
      </section>

      <section className="section contact">
        <Reveal from="left">
          {status === "success" ? (
            <div className="form__done" role="status">
              <h3>Thank you!</h3>
              <p>Your enquiry has been sent. We’ll get back to you very soon.</p>
              <button className="btn btn--ghost" onClick={() => setStatus("idle")}>Send another enquiry</button>
            </div>
          ) : (
            <form className="form" onSubmit={sendEmail} noValidate aria-label="Enquiry form">
              <div className="form__row">
                <Field id="name" label="Your name *" error={err.name}><input {...a("name")} value={f.name} onChange={set("name")} autoComplete="name" required /></Field>
                <Field id="email" label="Email *" error={err.email}><input {...a("email")} type="email" value={f.email} onChange={set("email")} autoComplete="email" required /></Field>
              </div>
              <div className="form__row">
                <Field id="phone" label="Phone" error={err.phone}><input {...a("phone")} type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></Field>
                <Field id="type" label="Event type *"><select id="type" value={f.type} onChange={set("type")}>{eventTypes.map((t) => <option key={t}>{t}</option>)}</select></Field>
              </div>
              <div className="form__row">
                <Field id="date" label="Event date *" error={err.date}><input {...a("date")} type="date" min={today} value={f.date} onChange={set("date")} required /></Field>
                <Field id="place" label="Event location *" error={err.place}><input {...a("place")} value={f.place} onChange={set("place")} placeholder="e.g. Karaikudi, Tamil Nadu" required /></Field>
              </div>
              <Field id="note" label="Message"><textarea id="note" rows="4" value={f.note} onChange={set("note")} placeholder="Events, guest count, photography or films, drone, albums..." /></Field>
              <input className="form__hp" name="_gotcha" tabIndex="-1" autoComplete="off" aria-hidden="true" value={f._gotcha} onChange={set("_gotcha")} />

              {status === "error" && (
                <p className="form__error" role="alert">
                  {site.formspreeEndpoint ? "Sorry, we couldn’t send your enquiry. Please try again, or use WhatsApp or email us directly." : "The email form isn’t connected yet. Please use WhatsApp or email us directly."}
                </p>
              )}
              <div className="form__actions">
                <button className="btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"}</button>
                <button className="btn btn--ghost" type="button" onClick={sendWhatsApp}>Send on WhatsApp</button>
              </div>
            </form>
          )}
        </Reveal>

        <Reveal from="right" className="info" delay={120}>
          <h3>{site.name}</h3>
          {site.studio && <p>Studio: {site.studio}</p>}
          <p>Phone: <a href={`tel:+${site.whatsapp}`}>{site.phones[0]}</a></p>
          <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p>Instagram: <a href={site.instagram} target="_blank" rel="noreferrer">{site.instagramHandle}</a></p>
          <p className="muted">We serve {site.locations.join(", ")}.</p>
        </Reveal>
      </section>
    </>
  );
}
