import { useEffect, useState, useCallback } from "react";

export type VerseRef = {
  book: number;
  chapter: number;
  verse: number;
  text: string;
  ts: number;
};

export type LastRead = { book: number; chapter: number; ts: number };

const FAV_KEY = "biblia:favs";
const LAST_KEY = "biblia:last";
const HIST_KEY = "biblia:history";
const HL_KEY = "biblia:highlights";
const FONT_KEY = "biblia:font";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("biblia:storage", { detail: { key } }));
}

function useStored<T>(key: string, initial: T): [T, (v: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    setValue(read<T>(key, initial));
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail || detail.key === key) setValue(read<T>(key, initial));
    };
    window.addEventListener("biblia:storage", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("biblia:storage", handler);
      window.removeEventListener("storage", handler);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const setter = useCallback(
    (v: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
        write(key, next);
        return next;
      });
    },
    [key],
  );
  return [value, setter];
}

// ---------- Favorites ----------
const refKey = (r: { book: number; chapter: number; verse: number }) =>
  `${r.book}:${r.chapter}:${r.verse}`;

export function useFavorites() {
  const [favs, setFavs] = useStored<VerseRef[]>(FAV_KEY, []);
  const isFav = useCallback(
    (r: { book: number; chapter: number; verse: number }) =>
      favs.some((f) => refKey(f) === refKey(r)),
    [favs],
  );
  const toggle = useCallback(
    (r: Omit<VerseRef, "ts">) => {
      setFavs((prev) => {
        const k = refKey(r);
        const exists = prev.some((f) => refKey(f) === k);
        if (exists) return prev.filter((f) => refKey(f) !== k);
        return [{ ...r, ts: Date.now() }, ...prev];
      });
    },
    [setFavs],
  );
  const remove = useCallback(
    (r: { book: number; chapter: number; verse: number }) => {
      setFavs((prev) => prev.filter((f) => refKey(f) !== refKey(r)));
    },
    [setFavs],
  );
  return { favs, isFav, toggle, remove };
}

// ---------- Last read & history ----------
export function useLastRead() {
  return useStored<LastRead | null>(LAST_KEY, null);
}

export function recordRead(book: number, chapter: number) {
  if (typeof window === "undefined") return;
  write(LAST_KEY, { book, chapter, ts: Date.now() });
  const hist = read<LastRead[]>(HIST_KEY, []);
  const without = hist.filter((h) => !(h.book === book && h.chapter === chapter));
  write(HIST_KEY, [{ book, chapter, ts: Date.now() }, ...without].slice(0, 20));
}

export function useHistory() {
  const [hist] = useStored<LastRead[]>(HIST_KEY, []);
  return hist;
}

// ---------- Highlights ----------
export type Highlight = { color: "gold" | "rose" | "sky" | "sage" };
export function useHighlights() {
  return useStored<Record<string, Highlight>>(HL_KEY, {});
}
export function highlightKey(r: { book: number; chapter: number; verse: number }) {
  return refKey(r);
}

// ---------- Reader font size ----------
export function useFontSize() {
  return useStored<number>(FONT_KEY, 18);
}
