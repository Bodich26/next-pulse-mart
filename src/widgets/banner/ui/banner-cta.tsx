import { ButtonLink } from "@/shared";
import { ChevronRight } from "lucide-react";

export const BannerCta = () => {
  return (
    <section
      aria-label="Workshop Statement and Navigation"
      className="grid grid-cols-1 gap-8 rounded-3xl border border-border bg-card p-8 sm:p-10 text-card-foreground shadow-xs lg:grid-cols-12 lg:items-center"
    >
      <blockquote className="lg:col-span-7">
        <p className="text-lg font-semibold leading-relaxed text-foreground sm:text-xl">
          &ldquo;We build tools that survive the tour bus, the foundry floor,
          and the studio rack. If it doesn&apos;t feel indestructible, it
          doesn&apos;t leave our bench.&rdquo;
        </p>
        <footer className="mt-4 text-xs font-medium text-muted-foreground">
          — PulseMart Custom Shop Engineering Division
        </footer>
      </blockquote>

      <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col text-xs">
        <ButtonLink
          href={`/catalog`}
          text="Catalog"
          IconComponent={ChevronRight}
          className="px-6 py-4 bg-primary flex items-center justify-center gap-2 text-primary-foreground transition-colors hover:bg-primary/90"
        />
        <ButtonLink
          href={`/drop`}
          text="Live Drop"
          IconComponent={ChevronRight}
          className="px-6 py-4 bg-muted flex items-center justify-center gap-2 text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        />
      </div>
    </section>
  );
};
