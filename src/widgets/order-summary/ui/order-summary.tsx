import { CART_ITEMS } from "@/shared";
import { ChevronRight, ShieldCheck, Trash2, Truck } from "lucide-react";

export const OrderSummary = () => {
  const subtotal = CART_ITEMS.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0,
  );
  const shippingCost = 25;
  const totalAmount = subtotal + shippingCost;

  return (
    <aside
      aria-label="Order Summary"
      className="lg:sticky lg:top-24 lg:col-span-5"
    >
      <div className="space-y-6 rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-xs">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="text-sm font-bold tracking-tight text-foreground">
            Manifest Summary
          </h2>
          <span className="text-xs font-medium text-muted-foreground">
            {CART_ITEMS.length} lines
          </span>
        </div>

        {/* Список товаров в заказе */}
        <ul className="divide-y divide-border text-xs">
          {CART_ITEMS.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-muted text-[10px] font-medium text-muted-foreground">
                  Img
                </div>
                <div>
                  <span className="text-[11px] text-muted-foreground">
                    {item.sku} · Qty: {item.quantity}
                  </span>
                  <p className="mt-0.5 font-semibold text-foreground">
                    {item.title}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <span className="font-bold text-foreground">
                  ${item.unitPrice * item.quantity}
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${item.title}`}
                  className="text-muted-foreground transition-colors hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Промокод */}
        <div className="border-t border-border pt-5 text-xs">
          <label
            htmlFor="promo-code"
            className="block font-medium text-muted-foreground"
          >
            Access / Promo Code
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="promo-code"
              name="promoCode"
              type="text"
              placeholder="Enter code..."
              className="w-full rounded-2xl border border-input bg-muted/40 px-4 py-2.5 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
            />
            <button
              type="button"
              className="shrink-0 rounded-2xl bg-primary px-4 py-2.5 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Apply
            </button>
          </div>
        </div>

        {/* Финансовый расчет */}
        <dl className="space-y-2.5 border-t border-border pt-5 text-xs">
          <div className="flex justify-between text-muted-foreground">
            <dt>Subtotal:</dt>
            <dd className="font-medium text-foreground">${subtotal}.00</dd>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <dt>Armored Freight:</dt>
            <dd className="font-medium text-foreground">${shippingCost}.00</dd>
          </div>
          <div className="flex justify-between border-t border-border pt-3 text-base font-bold text-foreground">
            <dt>Total Due:</dt>
            <dd className="text-xl text-primary">${totalAmount}.00 USD</dd>
          </div>
        </dl>

        <button
          type="submit"
          form="checkout-form"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <span>Proceed to Payment // ${totalAmount}.00</span>
          <ChevronRight className="h-4 w-4" />
        </button>

        {/* Гарантии безопасности */}
        <div className="flex items-center justify-between border-t border-border pt-4 text-[11px] font-medium text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            <span>Escrow Protected</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 text-primary" />
            <span>Tracked Dispatch</span>
          </span>
        </div>
      </div>
    </aside>
  );
};
