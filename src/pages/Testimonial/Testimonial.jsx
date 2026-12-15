import { useState } from "react";
import Seo from "../../components/Seo/Seo.jsx";
import { addTestimonial } from "../../api/store.js";
import { eventTypes, seo } from "../../data.js";
import "./Testimonial.css";

const empty = { name: "", location: "", type: "", rating: 0, message: "", consent: false, _gotcha: "" };

export default function Testimonial() {
  const [f, setF] = useState(empty);
  const [err, setErr] = useState({});
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (f._gotcha) return;
    const er = {};
    if (!f.name.trim()) er.name = "Please enter your name.";
    if (!f.type) er.type = "Please select the event type.";
    if (!f.rating) er.rating = "Please choose a rating.";
    if (f.message.trim().length < 20) er.message = "Please write at least 20 characters.";
    if (!f.consent) er.consent = "Please confirm that we may display your review.";
    setErr(er);
    if (Object.keys(er).length) return;
    setStatus("sending");
    try {
      await addTestimonial({ name: f.name.trim(), location: f.location.trim(), eventType: f.type, rating: f.rating, message: f.message.trim() });
      setStatus("success"); setF(empty);
    } catch { setStatus("error"); }
  };

  return (
    <>
      <Seo {...seo.testimonial} path="/testimonial" />
      <section className="page-head">
        <p className="eyebrow">Testimonial</p>
        <h1>Share Your Experience</h1>
        <p>Worked with us? We’d love to hear how it went. Your words help other families and couples choose with confidence.</p>
      </section>
      <section className="section tform">
        {status === "success" ? (
          <div className="form__done" role="status">
            <h3>Thank you!</h3>
            <p>Your testimonial has been received. It will appear on our website once it has been reviewed.</p>
            <button className="btn btn--ghost" onClick={() => setStatus("idle")}>Write another</button>
          </div>
        ) : (
          <form className="form" onSubmit={submit} noValidate aria-label="Testimonial form">
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="t-name">Your name *</label>
                <input id="t-name" value={f.name} onChange={set("name")} aria-invalid={!!err.name} autoComplete="name" />
                {err.name && <small role="alert">{err.name}</small>}
              </div>
              <div className="form__field">
                <label htmlFor="t-loc">Event location</label>
                <input id="t-loc" value={f.location} onChange={set("location")} placeholder="e.g. Karaikudi" />
              </div>
            </div>
            <div className="form__field">
              <label htmlFor="t-type">Event type *</label>
              <select id="t-type" value={f.type} onChange={set("type")} aria-invalid={!!err.type}>
                <option value="">Select event type</option>
                {eventTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
              {err.type && <small role="alert">{err.type}</small>}
            </div>
            <fieldset className="stars">
              <legend>Your rating *</legend>
              <div className="stars__row">
                {[5, 4, 3, 2, 1].map((v) => (
                  <span key={v} className="stars__opt">
                    <input type="radio" name="rating" id={`r${v}`} value={v} checked={f.rating === v} onChange={() => setF({ ...f, rating: v })} />
                    <label htmlFor={`r${v}`} title={`${v} out of 5`}><span aria-hidden="true">★</span><span className="sr-only">{v} out of 5 stars</span></label>
                  </span>
                ))}
              </div>
              {err.rating && <small role="alert">{err.rating}</small>}
            </fieldset>
            <div className="form__field">
              <label htmlFor="t-msg">Your testimonial *</label>
              <textarea id="t-msg" rows="6" maxLength={600} value={f.message} onChange={set("message")} aria-invalid={!!err.message} placeholder="Tell us about your experience with Dark Studioz..." />
              <span className="form__ok">{f.message.length}/600</span>
              {err.message && <small role="alert">{err.message}</small>}
            </div>
            <label className="form__check">
              <input type="checkbox" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} />
              <span>I agree that Dark Studioz may display my name, location and testimonial on its website.</span>
            </label>
            {err.consent && <small className="form__error" role="alert">{err.consent}</small>}
            <input className="form__hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={f._gotcha} onChange={set("_gotcha")} />
            {status === "error" && <p className="form__error" role="alert">Sorry, we couldn’t send your testimonial. Please try again later.</p>}
            <div className="form__actions"><button className="btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit testimonial"}</button></div>
          </form>
        )}
      </section>
    </>
  );
}
