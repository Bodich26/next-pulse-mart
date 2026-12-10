import { NavTrail } from "@/shared";
import { CheckoutOrderFrom } from "@/features/checkout-order";
import { OrderSummary } from "@/widgets/order-summary";

export default function Cart() {
  return (
    <div className="space-y-8">
      <NavTrail
        items={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
        ]}
      />

      <div className="border-b border-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Step 01 of 02 // Dispatch &amp; Settlement
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Order Configuration
        </h1>
      </div>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <CheckoutOrderFrom />
        <OrderSummary />
      </div>
    </div>
  );
}
