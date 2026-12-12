import { NavTrail } from "@/shared";
import { OnboardingPerksBlock } from "./onboarding-perks-block";
import { SignupForm } from "@/features/auth";
import { UserPlus } from "lucide-react";
import { FooterAuth } from "./footer-auth";

export const SignupBlock = () => {
  return (
    <>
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

        <OnboardingPerksBlock />
      </section>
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

          <SignupForm />
        </div>
        <FooterAuth variant="signup" />
      </section>
    </>
  );
};
