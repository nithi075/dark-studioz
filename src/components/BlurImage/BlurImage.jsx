import { useEffect, useRef, useState } from "react";
import { lqip } from "../../lqip.js";
import "./BlurImage.css";

// Blur-up image: tiny blurred placeholder -> sharp image. `fill` = parent controls the size.
export default function BlurImage({ src, alt, fill = false, loading = "lazy", className = "", priority = false, fallback = "/images/img02.jpg" }) {
  const meta = lqip[src.split("/").pop()];
  const [loaded, setLoaded] = useState(false);
  const [url, setUrl] = useState(src);
  const ref = useRef(null);

  useEffect(() => { setUrl(src); setLoaded(false); }, [src]);
  useEffect(() => { if (ref.current && ref.current.complete && ref.current.naturalWidth) setLoaded(true); }, [url]);

  const webp = url.endsWith(".jpg") && !import.meta.env.VITE_PREVIEW ? url.replace(/\.jpg$/, ".webp") : null;
  const sized = !fill && meta;
  return (
    <span className={`bimg ${fill ? "bimg--fill" : ""} ${!fill && !meta ? "bimg--auto" : ""} ${loaded ? "is-loaded" : ""} ${className}`} style={meta ? { "--ar": `${meta.w} / ${meta.h}`, ...(sized ? { aspectRatio: `${meta.w} / ${meta.h}` } : {}) } : undefined}>
      {meta && <span className="bimg__ph" style={{ backgroundImage: `url(${meta.d})` }} aria-hidden="true" />}
      <picture>
        {webp && <source srcSet={webp} type="image/webp" />}
        <img ref={ref} className="bimg__img" src={url} alt={alt} loading={priority ? "eager" : loading} fetchPriority={priority ? "high" : undefined} width={meta?.w} height={meta?.h} onLoad={() => setLoaded(true)} onError={() => url !== fallback && setUrl(fallback)} />
      </picture>
    </span>
  );
}
