import { Gavel, Package, Settings } from "lucide-react";
import Link from "next/link";

export type ProfileTab = "orders" | "drops" | "settings";

type ProfileTabsProps = {
  activeTab: ProfileTab;
  ordersCount: number;
  dropsCount: number;
};

export const ProfileTabs = ({
  activeTab,
  ordersCount,
  dropsCount,
}: ProfileTabsProps) => {
  const tabs: Array<{
    id: ProfileTab;
    label: string;
    href: string;
    icon: typeof Package;
  }> = [
    {
      id: "orders",
      label: `Order History (${ordersCount})`,
      href: "/profile?tab=orders",
      icon: Package,
    },
    {
      id: "drops",
      label: `Drop History (${dropsCount})`,
      href: "/profile?tab=drops",
      icon: Gavel,
    },
    {
      id: "settings",
      label: "Security & Config",
      href: "/profile?tab=settings",
      icon: Settings,
    },
  ];

  return (
    <nav
      aria-label="Account Sections"
      className="flex flex-wrap gap-2 border-b border-border pb-6 text-xs font-medium"
    >
      {tabs.map(({ id, label, href, icon: Icon }) => {
        const isActive = activeTab === id;
        return (
          <Link
            key={id}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`flex items-center gap-2 rounded-full px-4 py-2.5 transition-colors ${
              isActive
                ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                : "border border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
