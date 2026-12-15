import { lqip } from "../../lqip.js";

// <picture> with a WebP source and the original JPG as fallback. Adds width/height to avoid layout shift.
export default function Picture({ src, alt, className, loading = "lazy", fetchPriority, ...rest }) {
  const meta = lqip[src.split("/").pop()];
  const webp = src.endsWith(".jpg") && !import.meta.env.VITE_PREVIEW ? src.replace(/\.jpg$/, ".webp") : null;
  return (
    <picture>
      {webp && <source srcSet={webp} type="image/webp" />}
      <img className={className} src={src} alt={alt} loading={loading} fetchPriority={fetchPriority} width={meta?.w} height={meta?.h} {...rest} />
    </picture>
  );
}
