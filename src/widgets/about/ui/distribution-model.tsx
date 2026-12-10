import { ARCHITECTURE_STEPS } from "@/shared";

export const DistributionModule = () => {
  return (
    <section
      aria-labelledby="operations-heading"
      className="rounded-3xl border border-border bg-card p-8 sm:p-10 text-card-foreground shadow-xs"
    >
      <h2
        id="operations-heading"
        className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
      >
        Dual-Channel Distribution Model
      </h2>
      <p className="mt-1 text-xs text-muted-foreground">
        How PulseMart separates standard production gear from one-off custom
        builds.
      </p>

      <ol className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {ARCHITECTURE_STEPS.map((item) => (
          <li
            key={item.step}
            className="rounded-2xl border border-border bg-muted/40 p-6 flex flex-col justify-between"
          >
            <div>
              <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                Step {item.step}
              </span>
              <h3 className="mt-4 text-sm font-bold text-foreground">
                {item.sector}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};
