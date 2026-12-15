import { useCallback, useEffect, useState } from "react";
import Seo from "../../components/Seo/Seo.jsx";
import { REMOTE, isAdmin, login, logout, leads, reviews } from "../../api/store.js";
import { seo } from "../../data.js";
import "./Admin.css";

const fmt = (d) => new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
const waLink = (n) => { let d = String(n).replace(/\D/g, ""); if (d.length === 10) d = `91${d}`; return `https://wa.me/${d}`; };
const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);

function exportCsv(rows) {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = ["Date,Name,WhatsApp,Event,Status", ...rows.map((r) => [r.created_at, r.name, r.whatsapp, r.event_type, r.status].map(esc).join(","))].join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "dark-studioz-enquiries.csv";
  a.click();
}

export default function Admin() {
  const [authed, setAuthed] = useState(isAdmin());
  const [cred, setCred] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [tab, setTab] = useState("leads");
  const [data, setData] = useState({ leads: [], reviews: [] });
  const [loading, setLoading] = useState(false);
  const [confirm, setConfirm] = useState(null);

  const out = useCallback((m = "") => { logout(); setAuthed(false); setMsg(m); }, []);
  const load = useCallback(async () => {
    setLoading(true); setMsg("");
    try { setData({ leads: await leads.list(), reviews: await reviews.list() }); }
    catch (e) { e.message === "auth" ? out("Session expired. Please sign in again.") : setMsg("Couldn’t load data. Check your connection and try Refresh."); }
    setLoading(false);
  }, [out]);
  useEffect(() => { if (authed) load(); }, [authed, load]);

  const signIn = async (e) => {
    e.preventDefault(); setMsg("");
    try { await login(cred.email, cred.password); setAuthed(true); setCred({ email: "", password: "" }); }
    catch (er) { setMsg(er.message); }
  };
  const act = async (fn) => { try { await fn(); setConfirm(null); await load(); } catch (e) { e.message === "auth" ? out("Session expired. Please sign in again.") : setMsg("Action failed. Please try again."); } };

  const demo = !REMOTE && <p className="adm__demo" role="note"><strong>Demo mode:</strong> data is saved only in this browser. Connect the MongoDB API in /server (see README) so enquiries from every visitor appear here.</p>;

  if (!authed) {
    return (
      <>
        <Seo {...seo.admin} path="/admin" noindex />
        <section className="page-head"><p className="eyebrow">Admin</p><h1>Sign in</h1></section>
        <section className="section adm adm--login">
          {demo}
          <form className="form" onSubmit={signIn} aria-label="Admin sign in">
            {REMOTE && (
              <div className="form__field"><label htmlFor="a-email">Email</label><input id="a-email" type="email" autoComplete="username" value={cred.email} onChange={(e) => setCred({ ...cred, email: e.target.value })} required /></div>
            )}
            <div className="form__field"><label htmlFor="a-pw">Password</label><input id="a-pw" type="password" autoComplete="current-password" value={cred.password} onChange={(e) => setCred({ ...cred, password: e.target.value })} required /></div>
            {msg && <p className="form__error" role="alert">{msg}</p>}
            <button className="btn" type="submit">Sign in</button>
          </form>
        </section>
      </>
    );
  }

  const newCount = data.leads.filter((l) => l.status === "new").length;
  const pending = data.reviews.filter((r) => !r.approved).length;
  return (
    <>
      <Seo {...seo.admin} path="/admin" noindex />
      <section className="page-head"><p className="eyebrow">Admin</p><h1>Dashboard</h1></section>
      <section className="section adm">
        {demo}
        <div className="adm__bar">
          <div className="adm__tabs" role="tablist">
            <button role="tab" aria-selected={tab === "leads"} className={tab === "leads" ? "is-on" : ""} onClick={() => setTab("leads")}>Enquiries ({data.leads.length}{newCount ? `, ${newCount} new` : ""})</button>
            <button role="tab" aria-selected={tab === "reviews"} className={tab === "reviews" ? "is-on" : ""} onClick={() => setTab("reviews")}>Testimonials ({data.reviews.length}{pending ? `, ${pending} pending` : ""})</button>
          </div>
          <div className="adm__actions">
            <button className="btn btn--ghost" onClick={load} disabled={loading}>{loading ? "Loading…" : "Refresh"}</button>
            {tab === "leads" && <button className="btn btn--ghost" onClick={() => exportCsv(data.leads)} disabled={!data.leads.length}>Export CSV</button>}
            <button className="btn btn--ghost" onClick={() => out()}>Log out</button>
          </div>
        </div>
        {msg && <p className="form__error" role="alert">{msg}</p>}

        {tab === "leads" ? (
          data.leads.length ? (
            <div className="adm__scroll">
              <table className="adm__table">
                <thead><tr><th>Date</th><th>Name</th><th>WhatsApp</th><th>Event</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {data.leads.map((l) => (
                    <tr key={l.id}>
                      <td>{fmt(l.created_at)}</td>
                      <td>{l.name}</td>
                      <td><a href={waLink(l.whatsapp)} target="_blank" rel="noreferrer">{l.whatsapp}</a></td>
                      <td>{l.event_type}</td>
                      <td><span className={`adm__pill ${l.status}`}>{l.status === "new" ? "New" : "Contacted"}</span></td>
                      <td className="adm__row">
                        <button onClick={() => act(() => leads.update(l.id, { status: l.status === "new" ? "contacted" : "new" }))}>{l.status === "new" ? "Mark contacted" : "Mark new"}</button>
                        {confirm === l.id ? <button className="danger" onClick={() => act(() => leads.remove(l.id))}>Confirm delete</button> : <button onClick={() => setConfirm(l.id)}>Delete</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="adm__empty">No enquiries yet. Submissions from the website popup will appear here.</p>
        ) : data.reviews.length ? (
          <div className="adm__reviews">
            {data.reviews.map((r) => (
              <article key={r.id} className={`adm__review ${r.approved ? "ok" : ""}`}>
                <header><strong>{r.name}</strong><span>{[r.location, r.event_type].filter(Boolean).join(" · ")}</span></header>
                <p className="adm__stars" aria-label={`${r.rating} out of 5`}>{stars(r.rating)}</p>
                <p>{r.message}</p>
                <footer>
                  <small>{fmt(r.created_at)} · {r.approved ? "Published" : "Pending approval"}</small>
                  <div className="adm__row">
                    <button onClick={() => act(() => reviews.update(r.id, { approved: !r.approved }))}>{r.approved ? "Unpublish" : "Approve & publish"}</button>
                    {confirm === r.id ? <button className="danger" onClick={() => act(() => reviews.remove(r.id))}>Confirm delete</button> : <button onClick={() => setConfirm(r.id)}>Delete</button>}
                  </div>
                </footer>
              </article>
            ))}
          </div>
        ) : <p className="adm__empty">No testimonials yet. Submissions from the Write a Testimonial page will appear here for approval.</p>}
      </section>
    </>
  );
}
