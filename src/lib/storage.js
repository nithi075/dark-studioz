// Safe browser storage (falls back to memory when storage is blocked)
const mem = { local: {}, session: {} };
function make(kind) {
  const get = () => { try { return window[`${kind}Storage`]; } catch { return null; } };
  return {
    get(k) { try { const v = get()?.getItem(k); return v === undefined || v === null ? (mem[kind][k] ?? null) : v; } catch { return mem[kind][k] ?? null; } },
    set(k, v) { mem[kind][k] = v; try { get()?.setItem(k, v); } catch { /* ignore */ } },
    remove(k) { delete mem[kind][k]; try { get()?.removeItem(k); } catch { /* ignore */ } },
  };
}
export const local = make("local");
export const session = make("session");
