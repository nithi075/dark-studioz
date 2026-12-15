import "dotenv/config";
import crypto from "node:crypto";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { Lead, Testimonial } from "./models.js";

const { MONGODB_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, CLIENT_ORIGIN = "", PORT = 4000 } = process.env;
for (const [k, v] of Object.entries({ MONGODB_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD })) {
  if (!v) { console.error(`Missing environment variable: ${k}`); process.exit(1); }
}

mongoose.set("bufferCommands", false); // fail fast if the database is down
mongoose.connect(MONGODB_URI).then(() => console.log("MongoDB connected")).catch((e) => console.error("MongoDB connection failed:", e.message));

const app = express();
app.set("trust proxy", 1);
app.use(helmet());
const allowed = [...CLIENT_ORIGIN.split(",").map((s) => s.trim()).filter(Boolean), "http://localhost:5173"];
app.use(cors({ origin: (o, cb) => cb(null, !o || allowed.includes(o)) }));
app.use(express.json({ limit: "10kb" }));

const limit = (max) => rateLimit({ windowMs: 15 * 60 * 1000, max, standardHeaders: true, legacyHeaders: false, message: { error: "Too many requests. Please try again later." } });
const wrap = (fn) => (req, res) => fn(req, res).catch((e) => { console.error(e.message); res.status(500).json({ error: "Server or database error." }); });
const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const same = (a, b) => { const h = (x) => crypto.createHash("sha256").update(String(x)).digest(); return crypto.timingSafeEqual(h(a), h(b)); };

/* ---------- public ---------- */
app.get("/api/health", (_req, res) => res.json({ ok: true, db: mongoose.connection.readyState === 1 }));

app.post("/api/leads", limit(20), wrap(async (req, res) => {
  const name = str(req.body.name, 100), whatsapp = str(req.body.whatsapp, 20), event_type = str(req.body.event_type, 60);
  const digits = whatsapp.replace(/\D/g, "");
  if (!name || !event_type || !/^\+?[\d\s-]+$/.test(whatsapp) || digits.length < 10 || digits.length > 15) return res.status(400).json({ error: "Invalid details." });
  await Lead.create({ name, whatsapp, event_type, source: str(req.body.source, 30) || "popup" });
  res.status(201).json({ ok: true });
}));

app.post("/api/testimonials", limit(10), wrap(async (req, res) => {
  const b = req.body, rating = Number(b.rating), message = str(b.message, 600);
  const name = str(b.name, 100), event_type = str(b.event_type, 60);
  if (!name || !event_type || !Number.isInteger(rating) || rating < 1 || rating > 5 || message.length < 20) return res.status(400).json({ error: "Invalid details." });
  await Testimonial.create({ name, location: str(b.location, 100), event_type, rating, message, approved: false });
  res.status(201).json({ ok: true });
}));

app.get("/api/testimonials/approved", wrap(async (_req, res) => {
  const rows = await Testimonial.find({ approved: true }).sort({ created_at: -1 }).limit(12).select("name location event_type rating message");
  res.json(rows);
}));

/* ---------- admin ---------- */
app.post("/api/admin/login", limit(10), (req, res) => {
  const { email, password } = req.body || {};
  if (!same(email ?? "", ADMIN_EMAIL) || !same(password ?? "", ADMIN_PASSWORD)) return res.status(401).json({ error: "Incorrect email or password." });
  res.json({ token: jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "8h" }) });
});

const auth = (req, res, next) => {
  try { jwt.verify((req.headers.authorization || "").replace(/^Bearer /, ""), JWT_SECRET); next(); }
  catch { res.status(401).json({ error: "Unauthorized" }); }
};
const validId = (req, res, next) => (mongoose.isValidObjectId(req.params.id) ? next() : res.status(400).json({ error: "Bad id" }));

const admin = express.Router();
admin.use(auth);
admin.get("/leads", wrap(async (_req, res) => res.json(await Lead.find().sort({ created_at: -1 }))));
admin.patch("/leads/:id", validId, wrap(async (req, res) => {
  if (!["new", "contacted"].includes(req.body.status)) return res.status(400).json({ error: "Invalid status." });
  await Lead.findByIdAndUpdate(req.params.id, { status: req.body.status }); res.json({ ok: true });
}));
admin.delete("/leads/:id", validId, wrap(async (req, res) => { await Lead.findByIdAndDelete(req.params.id); res.json({ ok: true }); }));
admin.get("/testimonials", wrap(async (_req, res) => res.json(await Testimonial.find().sort({ created_at: -1 }))));
admin.patch("/testimonials/:id", validId, wrap(async (req, res) => {
  if (typeof req.body.approved !== "boolean") return res.status(400).json({ error: "Invalid value." });
  await Testimonial.findByIdAndUpdate(req.params.id, { approved: req.body.approved }); res.json({ ok: true });
}));
admin.delete("/testimonials/:id", validId, wrap(async (req, res) => { await Testimonial.findByIdAndDelete(req.params.id); res.json({ ok: true }); }));
app.use("/api/admin", admin);

app.use((_req, res) => res.status(404).json({ error: "Not found" }));
app.listen(PORT, () => console.log(`Dark Studioz API running on port ${PORT}`));
