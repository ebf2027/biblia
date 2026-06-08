import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, CheckCircle2 } from "lucide-react";
import { READING_PLANS } from "@/lib/daily-verses";
import { BOOKS_BY_ID } from "@/lib/bible-books";
import { useHistory } from "@/lib/storage";
import { useMemo } from "react";

export const Route = createFileRoute("/planos")({
  head: () => ({
    meta: [
      { title: "Planos de Leitura — Bíblia Sagrada" },
      {
        name: "description",
        content: "Trilhas guiadas para criar o hábito de ler a Palavra todos os dias.",
      },
    ],
  }),
  component: PlansPage,
});

function PlansPage() {
  const history = useHistory();
  const readSet = useMemo(
    () => new Set(history.map((h) => `${h.book}:${h.chapter}`)),
    [history],
  );

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        Construa o hábito
      </div>
      <h1 className="mt-1 font-display text-4xl text-foreground sm:text-5xl">Planos de leitura</h1>
      <p className="mt-2 max-w-xl text-sm text-muted-foreground">
        Pequenos passos diários. Sua leitura recente é marcada automaticamente.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {READING_PLANS.map((plan) => {
          const done = plan.days.filter((d) => readSet.has(`${d.book}:${d.chapter}`)).length;
          const pct = Math.round((done / plan.days.length) * 100);
          return (
            <article
              key={plan.id}
              className="overflow-hidden rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-accent text-[color:var(--gold)]">
                  <CalendarDays className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h2 className="font-display text-2xl text-foreground">{plan.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span>
                    {done} de {plan.days.length} dias
                  </span>
                  <span>{pct}%</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-[color:var(--gold)] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <ol className="mt-5 max-h-56 space-y-1 overflow-auto pr-1">
                {plan.days.map((d, i) => {
                  const b = BOOKS_BY_ID[d.book];
                  const isDone = readSet.has(`${d.book}:${d.chapter}`);
                  return (
                    <li key={i}>
                      <Link
                        to="/leitura/$book/$chapter"
                        params={{ book: String(d.book), chapter: String(d.chapter) }}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent"
                      >
                        <span className="flex items-center gap-2 text-foreground">
                          <span className="w-7 text-xs tabular-nums text-muted-foreground">
                            D{i + 1}
                          </span>
                          {b?.name} {d.chapter}
                        </span>
                        {isDone && (
                          <CheckCircle2 className="h-4 w-4 text-[color:var(--gold)]" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </article>
          );
        })}
      </div>
    </main>
  );
}
