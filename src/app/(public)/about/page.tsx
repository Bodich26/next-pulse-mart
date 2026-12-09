import Link from "next/link";
import {
  Cpu,
  ShieldCheck,
  Gavel,
  PackageCheck,
  Terminal,
  ChevronRight,
} from "lucide-react";
import { NavTrail } from "@/shared";

const SYSTEM_METRICS = [
  {
    label: "Direct Catalog SKUs",
    value: "128+",
    detail: "Fixed-price dispatch",
  },
  {
    label: "Custom Shop Units",
    value: "01 / 01",
    detail: "Serialized hardware",
  },
  {
    label: "Escrow Settlement",
    value: "100%",
    detail: "Verified transactions",
  },
  { label: "Avg Dispatch Time", value: "< 24h", detail: "Armored logistics" },
];

const CORE_PROTOCOLS = [
  {
    code: "Protocol 01",
    title: "Zero Compromise Hardware",
    description:
      "Every piece of gear in our Core Catalog—from CNC-milled mechanical decks to high-output baritone pickups—is engineered for heavy daily abuse and acoustic precision.",
    icon: Cpu,
  },
  {
    code: "Protocol 02",
    title: "Curated Admin Auctions",
    description:
      "We do not clutter our catalog with bidding wars. Auctions are strictly reserved for one-off custom shop builds hand-selected by PulseMart engineers and featured on the main terminal.",
    icon: Gavel,
  },
  {
    code: "Protocol 03",
    title: "Direct Telemetry & Authenticity",
    description:
      "Each custom build ships with a laser-etched serial plate and cryptographic provenance log. No middlemen, no inflated retail markups, no synthetic fluff.",
    icon: ShieldCheck,
  },
  {
    code: "Protocol 04",
    title: "Rapid Armored Fulfillment",
    description:
      "All direct catalog orders are locked in inventory immediately upon checkout and dispatched from our central vault within one business cycle.",
    icon: PackageCheck,
  },
];

const ARCHITECTURE_STEPS = [
  {
    step: "01",
    sector: "Core Catalog // Direct Acquisition",
    summary:
      "Browse studio audio, custom peripherals, and limited apparel at transparent fixed prices. Add units to your manifest and execute instant checkout without waiting for timers.",
  },
  {
    step: "02",
    sector: "Featured Drops // Single-Lot Auctions",
    summary:
      "Monitor the main terminal banner for admin-curated prototype instruments and rare hardware. Place binding bids with anti-snipe protection (+30s extension on final-second bids).",
  },
  {
    step: "03",
    sector: "Escrow & Dispatch // Verified Delivery",
    summary:
      "Once settlement clears, your hardware undergoes final bench calibration before sealed transit with live tracking telemetry in your Operator Dossier.",
  },
];

export default function About() {
  return (
    <>
      <NavTrail
        items={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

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
            PulseMart is a hybrid hardware foundry and high-velocity
            distribution terminal built for musicians, audio engineers, and
            industrial gear purists. We strip away bloated retail conventions in
            favor of direct-to-operator manufacturing and curated single-lot
            custom drops.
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

      {/* 2. CORE OPERATING PROTOCOLS (4 ПРИНЦИПА) */}
      <section aria-labelledby="protocols-heading" className="space-y-6">
        <div className="border-b border-border pb-4">
          <h2
            id="protocols-heading"
            className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
          >
            Core Operating Protocols
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CORE_PROTOCOLS.map((protocol) => {
            const IconComponent = protocol.icon;
            return (
              <article
                key={protocol.code}
                className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-primary">
                      {protocol.code}
                    </span>
                    <IconComponent className="h-5 w-5 text-muted-foreground" />
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-foreground">
                    {protocol.title}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {protocol.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. HOW THE PLATFORM OPERATES (ПОШАГОВАЯ АРХИТЕКТУРА) */}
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

      {/* 4. ENGINEERING QUOTE & CTA */}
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
          <Link
            href="/catalog"
            className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <span>Explore Core Catalog</span>
            <ChevronRight className="h-4 w-4" />
          </Link>

          <Link
            href="/auctions"
            className="flex items-center justify-center gap-2 rounded-full bg-muted px-6 py-4 font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <span>Enter Live Auction</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
