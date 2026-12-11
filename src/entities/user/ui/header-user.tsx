import { LogOut } from "lucide-react";

export const HeaderUser = () => {
  return (
    <section className="rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-xs">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        {/* Идентификация пользователя */}
        <div className="flex items-start gap-5">
          <div
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-border bg-muted text-lg font-bold text-primary"
          >
            BK
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-0.5 font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {"Verified User"}
              </span>
              <span className="text-muted-foreground">ID: {"gf2374fvbsk"}</span>
            </div>

            <h1
              id="operator-dossier-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              {"Bohdan K."}
            </h1>

            <p className="mt-1 text-xs text-muted-foreground">
              {"operator@pulsemart.io"} · Registered:{" "}
              <time dateTime={"2026-09-14"}>{"Sep 14, 2026"}</time>
            </p>
          </div>
        </div>

        {/* Метрики и кнопка выхода */}
        <div className="flex flex-wrap items-center gap-6 border-t border-border pt-6 lg:border-t-0 lg:pt-0">
          <dl className="flex gap-6 border-r border-border pr-6 text-xs">
            <div>
              <dt className="text-[11px] font-medium text-muted-foreground">
                Orders
              </dt>
              <dd className="mt-0.5 text-lg font-bold text-foreground">{1}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-muted-foreground">
                Orders
              </dt>
              <dd className="mt-0.5 text-lg font-bold text-foreground">{1}</dd>
            </div>

            <div>
              <dt className="text-[11px] font-medium text-muted-foreground">
                Total Volume
              </dt>
              <dd className="mt-0.5 text-lg font-bold text-foreground">
                ${33123}
              </dd>
            </div>
          </dl>

          <form action="/api/auth/sign-out" method="POST">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-full bg-muted px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <LogOut className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Sign Out</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
