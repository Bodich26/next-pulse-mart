import Link from "next/link";
import {
  BookOpen,
  Clock,
  ChevronRight,
  Sliders,
  Headphones,
  Wrench,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { NavTrail } from "@/shared";

const FEATURED_POST = {
  slug: "building-zero-latency-75-cnc-deck",
  category: "Custom Keyboards",
  readTime: "6 min read",
  date: "2026-12-04",
  displayDate: "Dec 4, 2026",
  title:
    "Inside the Cyber-Deck 75%: CNC Brass Weights, Gasket Mounts & Acoustic Dampening",
  excerpt:
    "How we milled a 1.9 kg aluminum chassis, tuned plate flex for tactile switches, and eliminated case ping without stuffing the board with cheap foam.",
  author: "Bohdan K.",
  authorRole: "Hardware Design",
};

const BLOG_POSTS = [
  {
    slug: "open-back-vs-closed-back-studio-monitoring",
    category: "Studio & Audio",
    readTime: "5 min read",
    date: "2026-11-28",
    displayDate: "Nov 28, 2026",
    title:
      "Open-Back vs. Closed-Back: Choosing Headphones for Late-Night Mixing",
    excerpt:
      "A practical breakdown of soundstage, low-end accuracy, and bleed when tracking high-gain guitars or balancing dense mixes.",
    icon: Headphones,
  },
  {
    slug: "dialing-tight-low-end-extended-range-guitars",
    category: "Guitar & Tone",
    readTime: "7 min read",
    date: "2026-11-19",
    displayDate: "Nov 19, 2026",
    title:
      "Keeping Drop G Tight: String Tension, Scale Length & Analog Preamp Gain Staging",
    excerpt:
      "Why muddy low frequencies happen before your signal even hits the amp—and how to fix string gauge ratios and pick attack first.",
    icon: Sliders,
  },
  {
    slug: "lubing-stabilizers-and-switch-housing-guide",
    category: "Custom Keyboards",
    readTime: "4 min read",
    date: "2026-11-11",
    displayDate: "Nov 11, 2026",
    title: "Zero-Rattle Stabilizers: Bench Setup & Maintenance Checklist",
    excerpt:
      "Step-by-step wire balancing, syringe lube dosing, and housing tolerances so your spacebar sounds clean out of the box.",
    icon: Wrench,
  },
  {
    slug: "how-single-lot-custom-drops-work",
    category: "Workshop Logs",
    readTime: "3 min read",
    date: "2026-11-02",
    displayDate: "Nov 2, 2026",
    title: "Behind Our 01 / 01 Custom Shop Drops & Serialized Builds",
    excerpt:
      "Why we reserve live auctions strictly for one-off anodized prototypes, custom-wound pickups, and hand-finished instruments.",
    icon: Sparkles,
  },
];

export default function Blog() {
  return (
    <>
      <NavTrail
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
        ]}
      />

      {/* ================= 1. HERO & FEATURED ARTICLE ================= */}
      <section
        aria-labelledby="blog-hero-heading"
        className="rounded-3xl border border-border bg-card p-8 sm:p-12 text-card-foreground shadow-xs"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
              <BookOpen className="h-3.5 w-3.5" />
              <span>PulseMart Journal · Gear, Audio &amp; Bench Notes</span>
            </span>

            <h1
              id="blog-hero-heading"
              className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-5xl"
            >
              Build logs, tone guides &amp;{" "}
              <span className="text-primary">hardware deep dives.</span>
            </h1>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Honest breakdowns of custom peripherals, studio monitoring, and
            one-off instruments straight from our workshop.
          </p>
        </div>

        {/* Главная закреплённая статья */}
        <article className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-border bg-muted/40 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border border-border bg-card text-xs font-medium text-muted-foreground lg:col-span-5">
            Featured Cover // 16:10
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full bg-primary px-3 py-0.5 font-semibold text-primary-foreground">
                Featured
              </span>
              <span className="font-semibold text-primary">
                {FEATURED_POST.category}
              </span>
              <span className="text-muted-foreground">·</span>
              <time
                dateTime={FEATURED_POST.date}
                className="text-muted-foreground"
              >
                {FEATURED_POST.displayDate}
              </time>
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                {FEATURED_POST.readTime}
              </span>
            </div>

            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              <Link
                href={`/blog/${FEATURED_POST.slug}`}
                className="transition-colors hover:text-primary"
              >
                {FEATURED_POST.title}
              </Link>
            </h2>

            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {FEATURED_POST.excerpt}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4 text-xs">
              <div>
                <span className="font-semibold text-foreground">
                  {FEATURED_POST.author}
                </span>
                <span className="ml-2 text-muted-foreground">
                  · {FEATURED_POST.authorRole}
                </span>
              </div>

              <Link
                href={`/blog/${FEATURED_POST.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <span>Read Article</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </article>
      </section>

      {/* ================= 3. ARTICLES GRID ================= */}
      <section aria-labelledby="latest-articles-heading" className="space-y-6">
        <div className="border-b border-border pb-4">
          <h2
            id="Latest-blogs-heading"
            className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
          >
            Latest Guides & Build Notes
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {BLOG_POSTS.map((post) => {
            const IconComponent = post.icon;
            return (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-xs transition-colors hover:border-ring"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-primary">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                      <IconComponent className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs">
                  <time
                    dateTime={post.date}
                    className="font-medium text-muted-foreground"
                  >
                    {post.displayDate}
                  </time>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-foreground transition-colors group-hover:text-primary"
                  >
                    <span>Read Post</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ================= 4. NEWSLETTER / DROP ALERTS CTA ================= */}
      <section
        aria-labelledby="newsletter-heading"
        className="grid grid-cols-1 gap-8 rounded-3xl border border-border bg-card p-8 sm:p-10 text-card-foreground shadow-xs lg:grid-cols-12 lg:items-center"
      >
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Workshop Dispatch
          </p>
          <h2
            id="newsletter-heading"
            className="mt-2 text-xl font-bold tracking-tight text-foreground sm:text-2xl"
          >
            Get new build guides &amp; custom drop alerts.
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            No spam or daily promos—only new hardware breakdowns and early
            notifications before 01/01 custom shop auctions go live.
          </p>
        </div>

        <form className="flex flex-col gap-3 sm:flex-row lg:col-span-5 text-xs">
          <label htmlFor="blog-subscribe-email" className="sr-only">
            Email address
          </label>
          <input
            id="blog-subscribe-email"
            name="email"
            type="email"
            required
            placeholder="you@domain.com"
            className="w-full rounded-full border border-input bg-muted/40 px-5 py-3.5 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-primary px-6 py-3.5 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Subscribe
          </button>
        </form>
      </section>
    </>
  );
}
