import { useEffect, useState } from "react";
import { lqip } from "../lqip.js";

// Number of columns for the current screen width. Example: useColumns({ 560: 2, 1000: 3 }, 4)
// = 2 columns up to 560px, 3 up to 1000px, otherwise 4.
export function useColumns(breakpoints, fallback) {
  const calc = () => {
    const w = typeof window === "undefined" ? 1200 : window.innerWidth;
    const hit = Object.keys(breakpoints).map(Number).sort((a, b) => a - b).find((bp) => w <= bp);
    return hit ? breakpoints[hit] : fallback;
  };
  const [n, setN] = useState(calc);
  useEffect(() => {
    const on = () => setN(calc());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return n;
}

// Height / width of an image (original aspect ratio)
export const ratioOf = (src) => { const m = lqip[src.split("/").pop()]; return m ? m.h / m.w : 1.25; };

// Splits items into n columns, always adding to the shortest column (keeps every image at its original ratio, no gaps).
export function distribute(items, n, getSrc = (i) => i.src) {
  const cols = Array.from({ length: n }, () => ({ h: 0, items: [] }));
  items.forEach((it) => {
    const c = cols.reduce((a, b) => (b.h < a.h ? b : a));
    c.items.push(it);
    c.h += ratioOf(getSrc(it));
  });
  return cols.map((c) => c.items);
}
