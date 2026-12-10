import { Button } from "@/shared";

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

      <form
        id={"form-rhf-subscribe"}
        className="flex flex-col gap-3 sm:flex-row lg:col-span-5 text-xs"
      >
        {/* <FieldGroup>
          <Controller
            name="title"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="form-rhf-demo-title">Bug Title</FieldLabel>
                <Input
                  {...field}
                  id="form-rhf-demo-title"
                  aria-invalid={fieldState.invalid}
                  placeholder="Login button not working on mobile"
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup> */}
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
        <Button type="submit" className="px-6" form="form-rhf-subscribe">
          Subscribe
        </Button>
      </form>
    </section>
  );
};
