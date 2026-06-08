import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Heart, RefreshCw, Search, Sparkles } from "lucide-react";
import { randomVerse, verseOfTheDay, DAILY_VERSES } from "@/lib/daily-verses";
import { BOOKS_BY_ID } from "@/lib/bible-books";
import { useFavorites, useLastRead } from "@/lib/storage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sola — Bíblia Sagrada em Português" },
      {
        name: "description",
        content:
          "Leia a Bíblia Sagrada em português, com versículo do dia, busca, favoritos e planos.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  // SSR-safe: render the day's verse first, then shuffle on mount (client only)
  // so each open gives a fresh one — without breaking hydration.
  const [verse, setVerse] = useState(() => verseOfTheDay());
  useEffect(() => {
    setVerse(randomVerse());
  }, []);

  const [lastRead] = useLastRead();
  const { favs } = useFavorites();
  const lastBook = lastRead ? BOOKS_BY_ID[lastRead.book] : null;

  return (
    <main>
      {/* HERO */}
      <section className="parchment-grain relative overflow-hidden border-b border-border/60">
        <div className="pointer-events-none absolute inset-0 -z-0">
          <div className="absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--gold)_28%,transparent),transparent)]" />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <Sparkles className="h-3 w-3 text-[color:var(--gold)]" />
              Versículo do momento
            </div>

            <blockquote
              key={verse.ref}
              className="fade-up mx-auto mt-7 max-w-3xl font-display text-3xl leading-snug text-foreground sm:text-5xl sm:leading-[1.1]"
            >
              <span className="text-[color:var(--gold)]">“</span>
              {verse.text}
              <span className="text-[color:var(--gold)]">”</span>
            </blockquote>

            <div className="mt-6 flex items-center justify-center gap-3">
              <Link
                to="/leitura/$book/$chapter"
                params={{ book: String(verse.book), chapter: String(verse.chapter) }}
                hash={`v${verse.verse}`}
                className="text-sm font-medium uppercase tracking-[0.18em] text-[color:var(--gold)] hover:underline"
              >
                {verse.ref}
              </Link>
              <button
                onClick={() => setVerse(randomVerse())}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
                aria-label="Outro versículo"
              >
                <RefreshCw className="h-3 w-3" />
                Outro
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/biblia"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90"
              >
                <BookOpen className="h-4 w-4" />
                Começar a ler
              </Link>
              <Link
                to="/buscar"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground hover:bg-accent"
              >
                <Search className="h-4 w-4" />
                Buscar na Palavra
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Continue reading */}
          <Link
            to={lastBook ? "/leitura/$book/$chapter" : "/biblia"}
            params={
              lastBook && lastRead
                ? { book: String(lastBook.id), chapter: String(lastRead.chapter) }
                : (undefined as never)
            }
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {lastBook ? "Continue de onde parou" : "Comece sua leitura"}
            </div>
            <div className="mt-2 font-display text-3xl text-foreground">
              {lastBook ? `${lastBook.name} ${lastRead!.chapter}` : "Gênesis 1"}
            </div>
            <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-[color:var(--gold)]">
              Abrir <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          {/* Favorites */}
          <Link
            to="/favoritos"
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Seus favoritos
            </div>
            <div className="mt-2 flex items-end gap-2">
              <span className="font-display text-5xl text-foreground">{favs.length}</span>
              <Heart className="mb-2 h-5 w-5 fill-[color:var(--gold)] text-[color:var(--gold)]" />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Versículos que tocam o seu coração, guardados aqui.
            </p>
          </Link>

          {/* Plans */}
          <Link
            to="/planos"
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg sm:col-span-2 lg:col-span-1"
          >
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Planos de leitura
            </div>
            <div className="mt-2 font-display text-3xl text-foreground">João em 21 dias</div>
            <p className="mt-3 text-sm text-muted-foreground">
              Construa o hábito. Um capítulo por dia, sem pressa.
            </p>
          </Link>
        </div>

        {/* Verse cloud — what others meditate on */}
        <div className="mt-12">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="font-display text-2xl text-foreground">Para meditar hoje</h2>
            <Link to="/buscar" className="text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground">
              Ver mais
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {DAILY_VERSES.slice(0, 4).map((v) => (
              <Link
                key={v.ref}
                to="/leitura/$book/$chapter"
                params={{ book: String(v.book), chapter: String(v.chapter) }}
                hash={`v${v.verse}`}
                className="group rounded-xl border border-border bg-card/60 p-4 transition-colors hover:bg-card"
              >
                <p className="font-display text-lg leading-snug text-foreground">“{v.text}”</p>
                <div className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-[color:var(--gold)]">
                  {v.ref}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
