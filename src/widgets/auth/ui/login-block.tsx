import { LoginForm } from "@/features/auth";
import { NavTrail } from "@/shared";
import { SecurityGuaranteesBlock } from "./security-guarantees-block";
import { Lock } from "lucide-react";
import { FooterAuth } from "./footer-auth";

export const LoginBlock = () => {
  return (
    <>
      <section
        aria-labelledby="login-briefing-heading"
        className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 sm:p-10 text-card-foreground shadow-xs lg:col-span-5"
      >
        <div>
          <NavTrail
            items={[
              { label: "Home", href: "/" },
              { label: "Login", href: "/login" },
            ]}
          />
          <h1
            id="signup-briefing-heading"
            className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Join <span className="text-primary">PulseMart.</span>
          </h1>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Create an account to order custom gear, bid on limited one-off
            builds, and keep all your purchases and deliveries in one place.
          </p>
        </div>
        <SecurityGuaranteesBlock />
      </section>
      <section
        aria-labelledby="login-form-heading"
        className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 sm:p-10 text-card-foreground shadow-xs lg:col-span-7"
      >
        <div>
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                01 // Credential Verification
              </p>
              <h2
                id="login-form-heading"
                className="mt-1 text-xl font-bold tracking-tight text-foreground"
              >
                Sign In to Market
              </h2>
            </div>
            <Lock className="h-5 w-5 text-muted-foreground" />
          </div>

          <LoginForm />
        </div>
        <FooterAuth variant="login" />
      </section>
    </>
  );
};
