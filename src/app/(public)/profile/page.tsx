"use client";
import { MOCK_USER, NavTrail, USER_DROPS, USER_ORDERS } from "@/shared";
import { HeaderUser } from "@/entities/user";
import { ProfileTab, ProfileTabs } from "@/widgets/profile-workspace";
import { ProfileSecurityForm } from "@/features/profile";
import { OrderAccordion } from "@/entities/order";
import { useState } from "react";

export default function Profile() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("orders");

  return (
    <div className="space-y-8">
      <NavTrail
        items={[
          { label: "Home", href: "/" },
          { label: "Profile", href: "/profile" },
        ]}
      />

      <HeaderUser />

      <ProfileTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        ordersCount={USER_ORDERS.length}
        dropsCount={USER_DROPS.length}
      />

      {activeTab === "orders" && (
        <section aria-labelledby="orders-section-heading" className="space-y-4">
          <h2
            id="orders-section-heading"
            className="text-lg font-bold tracking-tight text-foreground"
          >
            Dispatch Manifests &amp; Receipts
          </h2>
          <OrderAccordion orders={USER_ORDERS} />
        </section>
      )}

      {activeTab === "drops" && (
        <section aria-labelledby="drops-section-heading" className="space-y-4">
          <h2
            id="drops-section-heading"
            className="text-lg font-bold tracking-tight text-foreground"
          >
            Drop Allocations &amp; Receipts
          </h2>
          <OrderAccordion orders={USER_DROPS} />
        </section>
      )}

      {activeTab === "settings" && (
        <ProfileSecurityForm initialName={MOCK_USER.name} />
      )}
    </div>
  );
}
