import { useState } from "react";
import { site } from "../../data.js";
import "./CheckDate.css";

// Compact "is my date free?" form: validates, then opens WhatsApp with a prefilled message.
export default function CheckDate() {
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("");
  const [err, setErr] = useState({});
  const today = new Date().toISOString().slice(0, 10);

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!date) er.date = "Please choose your event date.";
    else if (date < today) er.date = "Please choose a future date.";
    if (!place.trim()) er.place = "Please enter the event location.";
    setErr(er);
    if (Object.keys(er).length) return;
    const msg = `Hi ${site.name}! Are you available on ${date} for an event in ${place.trim()}?`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <form className="cdate" onSubmit={submit} noValidate aria-label="Check date availability">
      <div className="cdate__field">
        <label htmlFor="cd-date" className="sr-only">Event date</label>
        <input id="cd-date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} aria-invalid={!!err.date} aria-describedby={err.date ? "cd-date-err" : undefined} />
        {err.date && <small id="cd-date-err" role="alert">{err.date}</small>}
      </div>
      <div className="cdate__field">
        <label htmlFor="cd-place" className="sr-only">Event location</label>
        <input id="cd-place" placeholder="Event location" value={place} onChange={(e) => setPlace(e.target.value)} aria-invalid={!!err.place} aria-describedby={err.place ? "cd-place-err" : undefined} />
        {err.place && <small id="cd-place-err" role="alert">{err.place}</small>}
      </div>
      <button className="btn" type="submit">Check my date</button>
    </form>
  );
}
