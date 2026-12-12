import { ButtonLink } from "@/shared";
import { ChevronRight } from "lucide-react";

type FooterAuthVariant = "login" | "signup";

const FOOTER_AUTH_CONFIG: Record<
  FooterAuthVariant,
  { prompt: string; linkText: string; href: string }
> = {
  login: {
    prompt: "You don't have an account yet?",
    linkText: "Click New Account",
    href: "/signup",
  },
  signup: {
    prompt: "Already have an operator account?",
    linkText: "Sign In",
    href: "/login",
  },
};

type FooterAuthProps = {
  variant?: FooterAuthVariant;
  prompt?: string;
  linkText?: string;
  href?: string;
};

export const FooterAuth = ({
  variant = "login",
  prompt,
  linkText,
  href,
}: FooterAuthProps) => {
  const preset = FOOTER_AUTH_CONFIG[variant];

  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs">
      <span className="text-muted-foreground">{prompt ?? preset.prompt}</span>
      <ButtonLink
        text={linkText ?? preset.linkText}
        href={href ?? preset.href}
        IconComponent={ChevronRight}
        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
      />
    </div>
  );
};
