import { ArrowUpRight, LucideIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "../lib/utils";

type Props = {
  className?: string;
  text: string;
  href: string;
  IconComponent?: LucideIcon;
};
export const ButtonLink = ({ href, text, className, IconComponent }: Props) => {
  return (
    <Link
      href={href}
      className={cn(
        `rounded-full inline-flex items-center gap-1 font-semibold text-foreground transition-colors group-hover:text-primary ${className}
      `,
      )}
    >
      <span>{text}</span>
      {IconComponent && <IconComponent className="h-4 w-4" />}
    </Link>
  );
};
