"use client";
import { ProductSummaryCard } from "@/entities/product";
import { calcCartSubtotal, CartItem } from "@/features/cart";
import { CheckoutFormData, SHIPPING_COSTS } from "@/features/checkout-order";
import { Button, Card, Field, FieldError, FieldLabel, Input } from "@/shared";
import { ChevronRight, ShieldCheck, Truck } from "lucide-react";
import { ReactNode, useState } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

type CheckoutSummaryProps = {
  items: CartItem[];
  renderItemAction?: (item: CartItem) => ReactNode;
};

export const CheckoutSummary = ({
  items,
  renderItemAction,
}: CheckoutSummaryProps) => {
  const form = useFormContext<CheckoutFormData>();
  const shippingMethod = useWatch({
    control: form.control,
    name: "shippingMethod",
  });

  const [discountAmount, setDiscountAmount] = useState(0);
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const subtotal = calcCartSubtotal(items);
  const shippingCost = SHIPPING_COSTS[shippingMethod ?? "courier"];
  const totalAmount = Math.max(0, subtotal + shippingCost - discountAmount);

  const handleApplyPromo = () => {
    const code = (form.getValues("promoCode") ?? "").trim().toUpperCase();
    setPromoFeedback(null);

    if (!code) {
      setDiscountAmount(0);
      setPromoFeedback({ ok: false, message: "Enter a promo code first." });
      return;
    }

    if (code === "PULSE10") {
      const nextDiscount = Math.round(subtotal * 0.1);
      setDiscountAmount(nextDiscount);
      setPromoFeedback({
        ok: true,
        message: `Code ${code} applied (-$${nextDiscount}).`,
      });
      return;
    }

    setDiscountAmount(0);
    setPromoFeedback({
      ok: false,
      message: "Invalid or expired promo code.",
    });
  };

  return (
    <aside
      aria-label="Order Summary"
      className="lg:sticky lg:top-24 lg:col-span-5"
    >
      <Card className="space-y-6 rounded-3xl p-8 text-card-foreground shadow-xs">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="text-sm font-bold tracking-tight text-foreground">
            Manifest Summary
          </h2>
          <span className="text-xs font-medium text-muted-foreground">
            {items.length} lines
          </span>
        </div>

        <ul className="divide-y divide-border text-xs">
          {items.map((item) => (
            <li
              key={item.product.id}
              className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
            >
              <ProductSummaryCard
                product={item.product}
                quantity={item.quantity}
              />

              <div className="flex flex-col items-end gap-2">
                <span className="font-bold text-foreground">
                  ${item.product.price * item.quantity}
                </span>
                {renderItemAction?.(item)}
              </div>
            </li>
          ))}
        </ul>

        <div className="border-t border-border pt-5 text-xs">
          <Controller
            name="promoCode"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="checkout-promo-code"
                  className="text-muted-foreground"
                >
                  Access / Promo Code
                </FieldLabel>
                <div className="mt-2 flex gap-2">
                  <Input
                    {...field}
                    id="checkout-promo-code"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter code..."
                  />
                  <Button
                    type="button"
                    onClick={handleApplyPromo}
                    className="h-auto shrink-0 rounded-2xl px-4 py-2.5 text-xs font-medium"
                  >
                    Apply
                  </Button>
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {promoFeedback && (
            <p
              role={promoFeedback.ok ? "status" : "alert"}
              className={`mt-2 text-[11px] font-medium ${
                promoFeedback.ok ? "text-emerald-600" : "text-destructive"
              }`}
            >
              {promoFeedback.message}
            </p>
          )}
        </div>

        <dl className="space-y-2.5 border-t border-border pt-5 text-xs">
          <div className="flex justify-between text-muted-foreground">
            <dt>Subtotal:</dt>
            <dd className="font-medium text-foreground">${subtotal}.00</dd>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <dt>
              {shippingMethod === "terminal"
                ? "Locker Terminal:"
                : "Armored Freight:"}
            </dt>
            <dd className="font-medium text-foreground">
              {shippingCost === 0 ? "Free" : `$${shippingCost}.00`}
            </dd>
          </div>
          {discountAmount > 0 && (
            <div className="flex justify-between text-emerald-600">
              <dt>Promo Discount:</dt>
              <dd className="font-medium">-${discountAmount}.00</dd>
            </div>
          )}
          <div className="flex justify-between border-t border-border pt-3 text-base font-bold text-foreground">
            <dt>Total Due:</dt>
            <dd className="text-xl text-primary">${totalAmount}.00 USD</dd>
          </div>
        </dl>

        <Button
          type="submit"
          form="checkout-form"
          disabled={form.formState.isSubmitting || items.length === 0}
          className="flex h-auto w-full items-center justify-center gap-2 rounded-full py-4 text-sm font-medium"
        >
          <span>
            {form.formState.isSubmitting
              ? "Processing..."
              : `Proceed to Payment // $${totalAmount}.00`}
          </span>
          <ChevronRight className="h-4 w-4" />
        </Button>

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
      </Card>
    </aside>
  );
};
