import { EmailSubscriptionForm } from "@/features/email-subscription";

export const BannerAlerts = () => {
  return (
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
      <EmailSubscriptionForm />
    </section>
  );
};
