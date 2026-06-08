import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Search as SearchIcon, Loader2 } from "lucide-react";
import { searchBible } from "@/lib/bible-api";
import { BOOKS_BY_ID, bookRef } from "@/lib/bible-books";

export const Route = createFileRoute("/buscar")({
  head: () => ({
    meta: [
      { title: "Buscar — Bíblia Sagrada" },
      { name: "description", content: "Busque palavras e frases em toda a Bíblia." },
    ],
  }),
  component: SearchPage,
});

const SUGGESTIONS = ["amor", "fé", "paz", "graça", "esperança", "perdão", "sabedoria"];

function SearchPage() {
  const [input, setInput] = useState("");
  const [q, setQ] = useState("");

  const { data, isFetching, error } = useQuery({
    queryKey: ["search", q],
    queryFn: () => searchBible(q),
    enabled: q.length > 1,
    staleTime: 1000 * 60 * 5,
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setQ(input.trim());
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="font-display text-4xl text-foreground sm:text-5xl">Buscar na Palavra</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Encontre versículos por palavra ou expressão em toda a Bíblia.
      </p>

      <form
        onSubmit={submit}
        className="mt-6 flex items-center gap-2 rounded-full border border-border bg-card p-1.5 shadow-sm focus-within:ring-2 focus-within:ring-ring/40"
      >
        <SearchIcon className="ml-3 h-4 w-4 text-muted-foreground" />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ex: o amor é sofredor…"
          className="flex-1 bg-transparent px-2 py-2 text-base text-foreground outline-none placeholder:text-muted-foreground"
          autoFocus
        />
        <button
          type="submit"
          className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Buscar
        </button>
      </form>

      {!q && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Sugestões:
          </span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => {
                setInput(s);
                setQ(s);
              }}
              className="rounded-full border border-border bg-card px-3 py-1 text-xs text-foreground hover:bg-accent"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <section className="mt-10">
        {isFetching && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Buscando…
          </div>
        )}
        {error && (
          <p className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
            Não foi possível realizar a busca. Tente novamente.
          </p>
        )}
        {data && (
          <>
            <div className="mb-4 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {data.length} resultado{data.length === 1 ? "" : "s"} para “{q}”
            </div>
            <ul className="space-y-3">
              {data.slice(0, 200).map((h) => {
                const b = BOOKS_BY_ID[h.book];
                if (!b) return null;
                return (
                  <li
                    key={h.pk}
                    className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-[color:var(--gold)]"
                  >
                    <Link
                      to="/leitura/$book/$chapter"
                      params={{ book: String(h.book), chapter: String(h.chapter) }}
                      hash={`v${h.verse}`}
                      className="block"
                    >
                      <div className="text-xs font-medium uppercase tracking-[0.18em] text-[color:var(--gold)]">
                        {bookRef(h.book, h.chapter, h.verse)}
                      </div>
                      <p
                        className="verse-text mt-2 font-display text-lg leading-snug text-foreground"
                        dangerouslySetInnerHTML={{ __html: h.text }}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
            {data.length === 0 && (
              <p className="text-sm text-muted-foreground">
                Nenhum versículo encontrado. Tente outra palavra.
              </p>
            )}
          </>
        )}
      </section>
    </main>
  );
}
