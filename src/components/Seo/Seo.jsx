import { useEffect } from "react";
import { site } from "../../data.js";

// Lightweight per-page SEO (no extra dependency). Sets title, description, canonical, Open Graph, Twitter and robots.
function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", value);
}

export default function Seo({ title, description, path = "/", image = "/images/og-image.jpg", noindex = false }) {
  useEffect(() => {
    const full = title ? `${title} | ${site.name}` : site.name;
    const abs = (p) => (p.startsWith("http") ? p : `${site.url}${p}`);
    document.title = full;
    setMeta("name", "description", description);
    setMeta("property", "og:title", full);
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", abs(image));
    setMeta("name", "twitter:title", full);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", abs(image));
    setMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");
    if (site.url) {
      setMeta("property", "og:url", abs(path));
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
      link.href = abs(path);
    }
  }, [title, description, path, image, noindex]);
  return null;
}
