import mongoose from "mongoose";

// Same field names the React app uses (event_type, created_at, ...)
const clean = { transform: (_doc, ret) => { ret.id = String(ret._id); delete ret._id; delete ret.__v; return ret; } };
const opts = { timestamps: { createdAt: "created_at", updatedAt: false }, toJSON: clean };

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 100 },
  whatsapp: { type: String, required: true, maxlength: 20 },
  event_type: { type: String, required: true, maxlength: 60 },
  source: { type: String, default: "popup", maxlength: 30 },
  status: { type: String, enum: ["new", "contacted"], default: "new" },
}, opts);

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 100 },
  location: { type: String, default: "", maxlength: 100 },
  event_type: { type: String, required: true, maxlength: 60 },
  rating: { type: Number, required: true, min: 1, max: 5 },
  message: { type: String, required: true, minlength: 20, maxlength: 600 },
  approved: { type: Boolean, default: false },
}, opts);

export const Lead = mongoose.model("Lead", leadSchema);
export const Testimonial = mongoose.model("Testimonial", testimonialSchema);
