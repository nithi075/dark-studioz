// Data layer for enquiries (leads), testimonials and the admin login.
// REMOTE mode  : your Node/Express + MongoDB API in /server (set VITE_API_URL). Real shared database + secure admin login.
// DEMO mode    : no API URL set -> data is kept in THIS browser only (localStorage). For testing; not shared with other visitors.
import { local, session } from "../lib/storage.js";

const API = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const DEMO_PASSWORD = import.meta.env.VITE_ADMIN_DEMO_PASSWORD || "admin123";
const TOKEN = "dsz-admin-token";
export const REMOTE = Boolean(API);

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);
const readLocal = (k) => { try { return JSON.parse(local.get(k) || "[]"); } catch { return []; } };
const writeLocal = (k, v) => local.set(k, JSON.stringify(v));

async function rest(path, { method = "GET", body, admin = false } = {}) {
  const token = admin ? session.get(TOKEN) : null;
  const res = await fetch(`${API}/api/${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (admin && res.status === 401) { session.remove(TOKEN); throw new Error("auth"); }
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json().catch(() => null);
}

/* ---------- public ---------- */
export async function addLead({ name, whatsapp, eventType, source = "popup" }) {
  if (REMOTE) return rest("leads", { method: "POST", body: { name, whatsapp, event_type: eventType, source } });
  writeLocal("dsz-leads", [{ id: uid(), created_at: new Date().toISOString(), name, whatsapp, event_type: eventType, source, status: "new" }, ...readLocal("dsz-leads")]);
}

export async function addTestimonial({ name, location, eventType, rating, message }) {
  if (REMOTE) return rest("testimonials", { method: "POST", body: { name, location, event_type: eventType, rating, message } });
  writeLocal("dsz-testimonials", [{ id: uid(), created_at: new Date().toISOString(), name, location, event_type: eventType, rating, message, approved: false }, ...readLocal("dsz-testimonials")]);
}

export async function getApprovedTestimonials() {
  if (REMOTE) return (await rest("testimonials/approved")) || [];
  return readLocal("dsz-testimonials").filter((t) => t.approved);
}

/* ---------- admin ---------- */
export const isAdmin = () => Boolean(session.get(TOKEN));
export const logout = () => session.remove(TOKEN);

export async function login(email, password) {
  if (!REMOTE) {
    if (password !== DEMO_PASSWORD) throw new Error("Incorrect password.");
    return session.set(TOKEN, "demo");
  }
  const res = await fetch(`${API}/api/admin/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.token) throw new Error(res.status === 429 ? "Too many attempts. Please wait and try again." : "Incorrect email or password.");
  session.set(TOKEN, data.token);
}

const table = (name, localKey) => ({
  list: async () => (REMOTE ? (await rest(`admin/${name}`, { admin: true })) || [] : readLocal(localKey)),
  update: async (id, patch) => (REMOTE ? rest(`admin/${name}/${id}`, { method: "PATCH", admin: true, body: patch }) : writeLocal(localKey, readLocal(localKey).map((r) => (r.id === id ? { ...r, ...patch } : r)))),
  remove: async (id) => (REMOTE ? rest(`admin/${name}/${id}`, { method: "DELETE", admin: true }) : writeLocal(localKey, readLocal(localKey).filter((r) => r.id !== id))),
});
export const leads = table("leads", "dsz-leads");
export const reviews = table("testimonials", "dsz-testimonials");
