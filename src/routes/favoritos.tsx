import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Trash2 } from "lucide-react";
import { useFavorites } from "@/lib/storage";
import { BOOKS_BY_ID, bookRef } from "@/lib/bible-books";

export const Route = createFileRoute("/favoritos")({
  head: () => ({
    meta: [
      { title: "Favoritos — Bíblia Sagrada" },
      { name: "description", content: "Seus versículos favoritos, guardados." },
    ],
  }),
  component: FavsPage,
});

function FavsPage() {
  const { favs, remove } = useFavorites();
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex items-center gap-3">
        <Heart className="h-6 w-6 fill-[color:var(--gold)] text-[color:var(--gold)]" />
        <h1 className="font-display text-4xl text-foreground sm:text-5xl">Favoritos</h1>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        {favs.length === 0
          ? "Você ainda não favoritou versículos. Toque no coração ao lado de qualquer versículo durante a leitura."
          : `${favs.length} versículo${favs.length === 1 ? "" : "s"} salvo${favs.length === 1 ? "" : "s"}.`}
      </p>

      {favs.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border bg-card/40 p-10 text-center">
          <Link
            to="/biblia"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Começar a ler
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {favs.map((f) => {
            const b = BOOKS_BY_ID[f.book];
            if (!b) return null;
            return (
              <li
                key={`${f.book}-${f.chapter}-${f.verse}`}
                className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4"
              >
                <div className="flex-1">
                  <Link
                    to="/leitura/$book/$chapter"
                    params={{ book: String(f.book), chapter: String(f.chapter) }}
                    hash={`v${f.verse}`}
                  >
                    <div className="text-xs font-medium uppercase tracking-[0.18em] text-[color:var(--gold)]">
                      {bookRef(f.book, f.chapter, f.verse)}
                    </div>
                    <p className="mt-1.5 font-display text-lg leading-snug text-foreground">
                      “{f.text}”
                    </p>
                  </Link>
                </div>
                <button
                  onClick={() => remove(f)}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted-foreground opacity-0 transition-opacity hover:bg-accent hover:text-destructive group-hover:opacity-100"
                  aria-label="Remover"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
