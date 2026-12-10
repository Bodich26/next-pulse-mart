import { SYSTEM_METRICS } from "@/shared";
import { Terminal } from "lucide-react";

export const AboutHero = () => {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="rounded-3xl border border-border bg-card p-8 sm:p-12 text-card-foreground shadow-xs"
    >
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
          <Terminal className="h-3.5 w-3.5" />
          <span>Architecture &amp; Philosophy · Rev 2.6</span>
        </span>

        <h1
          id="about-hero-heading"
          className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          Raw. Custom. Industrial.{" "}
          <span className="text-primary">No compromises.</span>
        </h1>

        <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
          PulseMart is a hybrid hardware foundry and high-velocity distribution
          terminal built for musicians, audio engineers, and industrial gear
          purists. We strip away bloated retail conventions in favor of
          direct-to-operator manufacturing and curated single-lot custom drops.
        </p>
      </div>

      {/* Ключевые системные показатели */}
      <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {SYSTEM_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-border bg-muted/40 p-5"
          >
            <dt className="text-[11px] font-medium tracking-wide text-muted-foreground">
              {metric.label}
            </dt>
            <dd className="mt-2 text-3xl font-bold tracking-tight text-foreground">
              {metric.value}
            </dd>
            <span className="mt-1 block text-[11px] font-semibold text-primary">
              {metric.detail}
            </span>
          </div>
        ))}
      </dl>
    </section>
  );
};
