// widgets/checkout-panel/ui/CheckoutPanel.tsx
"use client";
import { CartItem, RemoveFromCart } from "@/features/cart";
import { CheckoutOrderFrom, useCheckoutForm } from "@/features/checkout-order";
import { CART_ITEMS } from "@/shared";
import { useState } from "react";
import { FormProvider } from "react-hook-form";
import { CheckoutSummary } from "./checkout-summary";

// Если CART_ITEMS у тебя уже имеет вид { id, sku, title, unitPrice, quantity },
// приведи к CartItem на границе данных или маппинге
const INITIAL_CART_ITEMS: CartItem[] = CART_ITEMS.map((item) => ({
  quantity: item.quantity,
  product: {
    id: item.id,
    slug: item.id,
    title: item.title,
    sku: item.sku,
    unitPrice: item.unitPrice,
  },
}));

export const CheckoutPanel = () => {
  const [items, setItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const { form, handleCheckout, submitResult } = useCheckoutForm();

  const handleRemoveItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  return (
    <FormProvider {...form}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <CheckoutOrderFrom
          onSubmit={handleCheckout}
          submitResult={submitResult}
        />
        <CheckoutSummary
          items={items}
          renderItemAction={(item) => (
            <RemoveFromCart
              productId={item.product.id}
              productTitle={item.product.title}
              onRemove={handleRemoveItem}
            />
          )}
        />
      </div>
    </FormProvider>
  );
};
