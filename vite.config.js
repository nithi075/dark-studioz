import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Replaces __SITE_URL__ in index.html with VITE_SITE_URL (your live domain, no trailing slash).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const url = (env.VITE_SITE_URL || "").replace(/\/$/, "");
  return {
    plugins: [react(), { name: "site-url", transformIndexHtml: (html) => html.replaceAll("__SITE_URL__", url) }],
  };
});
