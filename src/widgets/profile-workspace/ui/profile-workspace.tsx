import { OrderAccordion, TOrderRecord } from "@/entities/order";
import { HeaderUser, TUserProfile } from "@/entities/user";
import { ProfileTab, ProfileTabs } from "./profile-tabs";
import { ProfileSecurityForm } from "@/features/profile";

type ProfileWorkspaceProps = {
  user: TUserProfile;
  orders: TOrderRecord[];
  drops: TOrderRecord[];
  activeTab: ProfileTab;
};

export const ProfileWorkspace = ({
  user,
  orders,
  drops,
  activeTab,
}: ProfileWorkspaceProps) => {
  return (
    <div className="space-y-8">
      <HeaderUser />

      <ProfileTabs
        activeTab={activeTab}
        ordersCount={orders.length}
        dropsCount={drops.length}
      />

      {activeTab === "orders" && (
        <section aria-labelledby="orders-section-heading" className="space-y-4">
          <h2
            id="orders-section-heading"
            className="text-lg font-bold tracking-tight text-foreground"
          >
            Dispatch Manifests &amp; Receipts
          </h2>
          <OrderAccordion orders={orders} />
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
          <OrderAccordion orders={drops} />
        </section>
      )}

      {activeTab === "settings" && (
        <ProfileSecurityForm initialName={user.name} />
      )}
    </div>
  );
};
