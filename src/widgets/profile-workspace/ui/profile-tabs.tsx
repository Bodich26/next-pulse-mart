"use client";
import { Gavel, LucideIcon, Package, Settings } from "lucide-react";

export type ProfileTab = "orders" | "drops" | "settings";
type ProfileTabsProps = {
  activeTab: ProfileTab;
  onTabChange: (tab: ProfileTab) => void;
  ordersCount: number;
  dropsCount: number;
};

type TabItem = {
  id: ProfileTab;
  label: string;
  icon: LucideIcon;
};

export const ProfileTabs = ({
  activeTab,
  onTabChange,
  ordersCount,
  dropsCount,
}: ProfileTabsProps) => {
  const tabs: TabItem[] = [
    { id: "orders", label: `Order History (${ordersCount})`, icon: Package },
    { id: "drops", label: `Drop History (${dropsCount})`, icon: Gavel },
    { id: "settings", label: "Security & Config", icon: Settings },
  ];

  return (
    <nav
      aria-label="Account Sections"
      className="flex flex-wrap gap-2 border-b border-border pb-6 text-xs font-medium"
    >
      {tabs.map(({ id, label, icon: Icon }) => {
        const isActive = activeTab === id;

        return (
          <button
            key={id}
            type="button"
            onClick={() => onTabChange(id)}
            aria-current={isActive ? "page" : undefined}
            className={`flex items-center gap-2 rounded-full px-4 py-2.5 transition-colors ${
              isActive
                ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                : "border border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
};
