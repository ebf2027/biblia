import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { BOOKS_BY_SLUG } from "@/lib/bible-books";

export const Route = createFileRoute("/biblia/$book")({
  loader: ({ params }) => {
    const book = BOOKS_BY_SLUG[params.book];
    if (!book) throw notFound();
    return { book };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.book.name} — Bíblia Sagrada` },
          {
            name: "description",
            content: `Leia ${loaderData.book.name} em português. ${loaderData.book.chapters} capítulos.`,
          },
        ]
      : [],
  }),
  component: BookPage,
});

function BookPage() {
  const { book } = Route.useLoaderData();
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        to="/biblia"
        className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="h-3 w-3" />
        Todos os livros
      </Link>
      <div className="mt-3 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        {book.testament === "AT" ? "Antigo Testamento" : "Novo Testamento"}
      </div>
      <h1 className="mt-1 font-display text-5xl text-foreground sm:text-6xl">{book.name}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {book.chapters} capítulos · Toque para abrir
      </p>

      <div className="mt-10 grid grid-cols-5 gap-2 sm:grid-cols-8 md:grid-cols-10">
        {Array.from({ length: book.chapters }, (_, i) => i + 1).map((c) => (
          <Link
            key={c}
            to="/leitura/$book/$chapter"
            params={{ book: String(book.id), chapter: String(c) }}
            className="group grid aspect-square place-items-center rounded-lg border border-border bg-card font-display text-lg text-foreground transition-all hover:-translate-y-0.5 hover:border-[color:var(--gold)] hover:bg-accent hover:text-[color:var(--gold)]"
          >
            {c}
          </Link>
        ))}
      </div>
    </main>
  );
}
