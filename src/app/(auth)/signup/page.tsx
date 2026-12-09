import Link from "next/link";
import {
  UserPlus,
  User,
  Mail,
  KeyRound,
  ShieldCheck,
  ChevronRight,
  Cpu,
  Fingerprint,
  PackageCheck,
} from "lucide-react";
import { NavTrail } from "@/shared";

const ONBOARDING_PERKS = [
  {
    code: "TIER-01",
    label: "Instant Catalog Access",
    detail: "Direct fixed-price checkout",
    icon: PackageCheck,
  },
  {
    code: "TIER-02",
    label: "Verified Auction Clearance",
    detail: "Bid on 01/01 custom drops",
    icon: Fingerprint,
  },
];

export default function Signup() {
  return (
    <div className="pt-15 m-auto max-w-[1000px] grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
      {/* ================= LEFT COLUMN: TERMINAL BRIEFING ================= */}
      <section
        aria-labelledby="signup-briefing-heading"
        className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 sm:p-10 text-card-foreground shadow-xs lg:col-span-5"
      >
        <div>
          <NavTrail
            items={[
              { label: "Home", href: "/" },
              { label: "Sign Up", href: "/signup" },
            ]}
          />

          <h1
            id="signup-briefing-heading"
            className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Create your <span className="text-primary">PulseMart</span> account.
          </h1>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Sign up to shop studio gear and custom peripherals, join exclusive
            single-lot drops, and track your orders in real time.
          </p>
        </div>

        <div className="mt-10 space-y-3 border-t border-border pt-6">
          {ONBOARDING_PERKS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.code}
                className="flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 text-xs"
              >
                <IconComponent className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground">
                      {item.label}
                    </span>
                    <span className="text-[10px] font-semibold text-primary">
                      {item.code}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= RIGHT COLUMN: REGISTRATION FORM ================= */}
      <section
        aria-labelledby="signup-form-heading"
        className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 sm:p-10 text-card-foreground shadow-xs lg:col-span-7"
      >
        <div>
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                01 // Operator Registration
              </p>
              <h2
                id="signup-form-heading"
                className="mt-1 text-xl font-bold tracking-tight text-foreground"
              >
                Create Market Account
              </h2>
            </div>
            <UserPlus className="h-5 w-5 text-muted-foreground" />
          </div>

          <form className="mt-6 space-y-4 text-xs">
            <div>
              <label
                htmlFor="signup-name"
                className="block font-medium text-muted-foreground"
              >
                Full Name / Callsign *
              </label>
              <div className="relative mt-2">
                <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="signup-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Bogdan K."
                  className="w-full rounded-2xl border border-input bg-muted/40 py-3 pl-11 pr-4 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="block font-medium text-muted-foreground"
              >
                Operator Email *
              </label>
              <div className="relative mt-2">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="operator@pulsemart.io"
                  className="w-full rounded-2xl border border-input bg-muted/40 py-3 pl-11 pr-4 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="signup-password"
                  className="block font-medium text-muted-foreground"
                >
                  Access Password *
                </label>
                <div className="relative mt-2">
                  <KeyRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="signup-password"
                    name="password"
                    type="password"
                    required
                    autoComplete="new-password"
                    placeholder="Min. 8 characters"
                    className="w-full rounded-2xl border border-input bg-muted/40 py-3 pl-11 pr-4 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-confirm-password"
                  className="block font-medium text-muted-foreground"
                >
                  Confirm Password *
                </label>
                <div className="relative mt-2">
                  <KeyRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="signup-confirm-password"
                    name="confirmPassword"
                    type="password"
                    required
                    autoComplete="new-password"
                    placeholder="Repeat password"
                    className="w-full rounded-2xl border border-input bg-muted/40 py-3 pl-11 pr-4 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="pt-1">
              <label className="flex cursor-pointer items-start gap-2.5 text-muted-foreground">
                <input
                  type="checkbox"
                  name="terms"
                  required
                  className="mt-0.5 h-4 w-4 rounded border-input accent-primary"
                />
                <span>
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    target="_blank"
                    className="font-medium text-foreground hover:text-primary hover:underline"
                  >
                    Escrow &amp; Auction Terms
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    target="_blank"
                    className="font-medium text-foreground hover:text-primary hover:underline"
                  >
                    Telemetry Privacy Policy
                  </Link>
                  .
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <span>Create Operator Account</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </form>

          {/* Разделитель OAuth / SSO */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-[11px] uppercase">
              <span className="bg-card px-3 font-medium text-muted-foreground">
                Or register via hardware / SSO
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-full border border-border bg-muted/40 px-4 py-3 font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Cpu className="h-4 w-4 text-primary" />
              <span>GitHub Operator ID</span>
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-full border border-border bg-muted/40 px-4 py-3 font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span>Google Workspace</span>
            </button>
          </div>
        </div>

        {/* Переход ко входу */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs">
          <span className="text-muted-foreground">
            Do you already have an account?
          </span>
          <Link
            href="/login"
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
          >
            <span>Login to Market</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
