import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { BOOKS, NEW_TESTAMENT, OLD_TESTAMENT } from "@/lib/bible-books";

export const Route = createFileRoute("/biblia/")({
  head: () => ({
    meta: [
      { title: "Bíblia — Antigo e Novo Testamento" },
      { name: "description", content: "Todos os 66 livros da Bíblia Sagrada em português." },
    ],
  }),
  component: BibleIndex,
});

function BibleIndex() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<"AT" | "NT" | "ALL">("ALL");

  const filtered = useMemo(() => {
    const list = tab === "AT" ? OLD_TESTAMENT : tab === "NT" ? NEW_TESTAMENT : BOOKS;
    const needle = q.trim().toLowerCase();
    if (!needle) return list;
    return list.filter(
      (b) =>
        b.name.toLowerCase().includes(needle) ||
        b.abbr.toLowerCase().includes(needle) ||
        b.slug.includes(needle),
    );
  }, [q, tab]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          Bíblia Sagrada · Almeida Revista e Corrigida
        </div>
        <h1 className="mt-2 font-display text-4xl text-foreground sm:text-5xl">Todos os livros</h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          39 livros do Antigo Testamento e 27 do Novo Testamento. Toque em um livro para escolher
          um capítulo.
        </p>
      </div>

      <div className="sticky top-16 z-30 -mx-4 mb-6 border-b border-border/60 bg-background/85 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-full border border-border bg-card p-1 text-xs">
            {(
              [
                ["ALL", "Todos"],
                ["AT", "Antigo"],
                ["NT", "Novo"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={
                  "rounded-full px-4 py-1.5 font-medium transition-colors " +
                  (tab === k
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground")
                }
              >
                {label}
              </button>
            ))}
          </div>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Filtrar livro…"
              className="w-full rounded-full border border-border bg-card py-2 pl-10 pr-4 text-sm text-foreground outline-none ring-ring/40 placeholder:text-muted-foreground focus:ring-2"
            />
          </div>
        </div>
      </div>

      <Section title="Antigo Testamento" books={filtered.filter((b) => b.testament === "AT")} />
      <Section
        title="Novo Testamento"
        books={filtered.filter((b) => b.testament === "NT")}
        className="mt-10"
      />
    </main>
  );
}

function Section({
  title,
  books,
  className = "",
}: {
  title: string;
  books: typeof BOOKS;
  className?: string;
}) {
  if (!books.length) return null;
  return (
    <section className={className}>
      <h2 className="mb-4 font-display text-2xl text-foreground">{title}</h2>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {books.map((b) => (
          <Link
            key={b.id}
            to="/biblia/$book"
            params={{ book: b.slug }}
            className="group relative overflow-hidden rounded-xl border border-border bg-card px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-[color:var(--gold)] hover:shadow"
          >
            <div className="font-display text-lg leading-tight text-foreground">{b.name}</div>
            <div className="mt-0.5 text-[11px] uppercase tracking-wider text-muted-foreground">
              {b.chapters} cap.
            </div>
            <div className="pointer-events-none absolute -bottom-2 -right-2 font-display text-5xl text-[color:var(--gold)]/10 transition-colors group-hover:text-[color:var(--gold)]/25">
              {b.abbr}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
