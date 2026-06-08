import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Heart,
  Minus,
  Plus,
  Share2,
} from "lucide-react";
import { BOOKS_BY_ID } from "@/lib/bible-books";
import { fetchChapter, plainText } from "@/lib/bible-api";
import {
  bookRef,
} from "@/lib/bible-books";
import {
  useFavorites,
  useFontSize,
  useHighlights,
  highlightKey,
  recordRead,
} from "@/lib/storage";

export const Route = createFileRoute("/leitura/$book/$chapter")({
  loader: ({ params }) => {
    const book = BOOKS_BY_ID[Number(params.book)];
    const chapter = Number(params.chapter);
    if (!book || !Number.isFinite(chapter) || chapter < 1 || chapter > book.chapters) {
      throw notFound();
    }
    return { book, chapter };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          {
            title: `${loaderData.book.name} ${loaderData.chapter} — Bíblia Sagrada`,
          },
          {
            name: "description",
            content: `Leia ${loaderData.book.name} capítulo ${loaderData.chapter} em português (ARC).`,
          },
        ]
      : [],
  }),
  component: Reader,
});

const HL_COLORS: Record<string, string> = {
  gold: "color-mix(in oklab, var(--gold) 28%, transparent)",
  rose: "color-mix(in oklab, oklch(0.75 0.18 15) 25%, transparent)",
  sky: "color-mix(in oklab, oklch(0.75 0.13 235) 25%, transparent)",
  sage: "color-mix(in oklab, oklch(0.78 0.10 145) 25%, transparent)",
};

function Reader() {
  const { book, chapter } = Route.useLoaderData();

  const { data, isLoading, error } = useQuery({
    queryKey: ["chapter", book.id, chapter],
    queryFn: () => fetchChapter(book.id, chapter),
    staleTime: 1000 * 60 * 60,
  });

  const [fontSize, setFontSize] = useFontSize();
  const { isFav, toggle } = useFavorites();
  const [highlights, setHighlights] = useHighlights();
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    recordRead(book.id, chapter);
    setSelected(null);
    // hash scroll
    if (typeof window !== "undefined" && window.location.hash) {
      const id = window.location.hash.slice(1);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 200);
    }
  }, [book.id, chapter]);

  const prevChapter = chapter > 1 ? chapter - 1 : null;
  const nextChapter = chapter < book.chapters ? chapter + 1 : null;

  const copySelected = async (verseNum: number, text: string) => {
    const payload = `“${plainText(text)}” — ${bookRef(book.id, chapter, verseNum)} (ARC)`;
    try {
      await navigator.clipboard.writeText(payload);
    } catch {}
  };

  const shareSelected = async (verseNum: number, text: string) => {
    const payload = `“${plainText(text)}” — ${bookRef(book.id, chapter, verseNum)}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: bookRef(book.id, chapter, verseNum), text: payload });
        return;
      } catch {}
    }
    copySelected(verseNum, text);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/biblia/$book"
          params={{ book: book.slug }}
          className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-3 w-3" />
          {book.name}
        </Link>
        <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
          <button
            onClick={() => setFontSize((s) => Math.max(14, s - 1))}
            className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label="Diminuir texto"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="px-1 text-[11px] tabular-nums text-muted-foreground">{fontSize}px</span>
          <button
            onClick={() => setFontSize((s) => Math.min(28, s + 1))}
            className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label="Aumentar texto"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Header */}
      <header className="mt-6 border-b border-border/60 pb-6 text-center">
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          {book.testament === "AT" ? "Antigo Testamento" : "Novo Testamento"}
        </div>
        <h1 className="mt-1 font-display text-5xl text-foreground sm:text-6xl">{book.name}</h1>
        <div className="mt-1 font-display text-xl text-[color:var(--gold)]">
          Capítulo {chapter}
        </div>
      </header>

      {/* Body */}
      <article
        className="prose-bible mt-8"
        style={{ fontSize: `${fontSize}px`, lineHeight: 1.85 }}
      >
        {isLoading && (
          <div className="space-y-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton-shimmer h-5 w-full rounded" />
            ))}
          </div>
        )}
        {error && (
          <p className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
            Não foi possível carregar este capítulo. Verifique sua conexão e tente novamente.
          </p>
        )}
        {data && (
          <div>
            {data.map((v, idx) => {
              const fav = isFav({ book: book.id, chapter, verse: v.verse });
              const hl = highlights[highlightKey({ book: book.id, chapter, verse: v.verse })];
              const isSel = selected === v.verse;
              return (
                <span
                  key={v.pk}
                  id={`v${v.verse}`}
                  className={
                    "verse-text relative cursor-pointer rounded px-0.5 transition-colors " +
                    (isSel ? "bg-accent/60" : "")
                  }
                  style={hl ? { background: HL_COLORS[hl.color] } : undefined}
                  onClick={() => setSelected(isSel ? null : v.verse)}
                >
                  <sup>{v.verse}</sup>
                  <span
                    className={idx === 0 && !hl ? "drop-cap" : ""}
                    dangerouslySetInnerHTML={{ __html: v.text }}
                  />
                  {fav && (
                    <Heart className="ml-1 inline h-3.5 w-3.5 fill-[color:var(--gold)] text-[color:var(--gold)] align-baseline" />
                  )}{" "}
                </span>
              );
            })}
          </div>
        )}
      </article>

      {/* Floating verse action bar */}
      {selected !== null && data && (
        <div className="fixed inset-x-0 bottom-16 z-50 px-4 md:bottom-6">
          <div className="mx-auto flex max-w-md items-center justify-between gap-2 rounded-2xl border border-border bg-card/95 p-2 shadow-xl backdrop-blur fade-up">
            <div className="px-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              {bookRef(book.id, chapter, selected)}
            </div>
            <div className="flex items-center gap-1">
              {(["gold", "rose", "sky", "sage"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    const key = highlightKey({ book: book.id, chapter, verse: selected });
                    setHighlights((prev) => {
                      const next = { ...prev };
                      if (next[key]?.color === c) delete next[key];
                      else next[key] = { color: c };
                      return next;
                    });
                  }}
                  className="h-6 w-6 rounded-full border border-border"
                  style={{ background: HL_COLORS[c] }}
                  aria-label={`Marcar ${c}`}
                />
              ))}
              <div className="mx-1 h-5 w-px bg-border" />
              <button
                onClick={() => {
                  const v = data.find((x) => x.verse === selected)!;
                  toggle({
                    book: book.id,
                    chapter,
                    verse: v.verse,
                    text: plainText(v.text),
                  });
                }}
                className="grid h-8 w-8 place-items-center rounded-full text-foreground hover:bg-accent"
                aria-label="Favoritar"
              >
                <Heart
                  className={
                    "h-4 w-4 " +
                    (isFav({ book: book.id, chapter, verse: selected })
                      ? "fill-[color:var(--gold)] text-[color:var(--gold)]"
                      : "")
                  }
                />
              </button>
              <button
                onClick={() => {
                  const v = data.find((x) => x.verse === selected)!;
                  copySelected(v.verse, v.text);
                }}
                className="grid h-8 w-8 place-items-center rounded-full text-foreground hover:bg-accent"
                aria-label="Copiar"
              >
                <Copy className="h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  const v = data.find((x) => x.verse === selected)!;
                  shareSelected(v.verse, v.text);
                }}
                className="grid h-8 w-8 place-items-center rounded-full text-foreground hover:bg-accent"
                aria-label="Compartilhar"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      <nav className="mt-12 flex items-center justify-between border-t border-border/60 pt-6">
        {prevChapter ? (
          <Link
            to="/leitura/$book/$chapter"
            params={{ book: String(book.id), chapter: String(prevChapter) }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground hover:bg-accent"
          >
            <ChevronLeft className="h-4 w-4" />
            Capítulo {prevChapter}
          </Link>
        ) : (
          <span />
        )}
        {nextChapter ? (
          <Link
            to="/leitura/$book/$chapter"
            params={{ book: String(book.id), chapter: String(nextChapter) }}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground hover:opacity-90"
          >
            Capítulo {nextChapter}
            <ChevronRight className="h-4 w-4" />
          </Link>
        ) : (
          <Link
            to="/biblia"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground hover:bg-accent"
          >
            Próximo livro
            <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </nav>
    </main>
  );
}
