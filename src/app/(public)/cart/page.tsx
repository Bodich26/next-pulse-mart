import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Cpu,
  Trash2,
  ChevronRight,
} from "lucide-react";
import { NavTrail } from "@/shared";

// Моковые позиции корзины (в продакшене синхронизируются с Zustand / Server Session)
const CART_ITEMS = [
  {
    id: "prod-1",
    sku: "PM-KB-001",
    title: "Cyber-Deck 75% Mechanical Keyboard",
    quantity: 1,
    unitPrice: 249,
  },
  {
    id: "prod-2",
    sku: "PM-AU-014",
    title: "Monitor Zero Studio Headphones",
    quantity: 1,
    unitPrice: 430,
  },
  {
    id: "prod-7",
    sku: "PM-KB-019",
    title: "Tungsten Artisan Escape Keycap",
    quantity: 2,
    unitPrice: 65,
  },
];

export default function Cart() {
  const subtotal = CART_ITEMS.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0,
  );
  const shippingCost = 25;
  const totalAmount = subtotal + shippingCost;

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

      {/* Двухколоночная сетка */}
      <form className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* ================= LEFT COLUMN: CUSTOMER & SHIPPING FORM ================= */}
        <div className="space-y-8 lg:col-span-7">
          {/* Блок 1: Идентификация получателя */}
          <fieldset className="space-y-5 rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-xs">
            <p className="px-2 text-xs font-bold uppercase tracking-wider text-foreground">
              01 // Recipient Identification
            </p>

            <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <div>
                <label
                  htmlFor="full-name"
                  className="block font-medium text-muted-foreground"
                >
                  Full Name / Callsign *
                </label>
                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  required
                  defaultValue="Bohdan K."
                  placeholder="Enter full name"
                  className="mt-2 w-full rounded-2xl border border-input bg-muted/40 px-4 py-3 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block font-medium text-muted-foreground"
                >
                  Contact Phone *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+380 (XX) XXX-XX-XX"
                  className="mt-2 w-full rounded-2xl border border-input bg-muted/40 px-4 py-3 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="email"
                  className="block font-medium text-muted-foreground"
                >
                  Email for Telemetry &amp; Tracking *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  defaultValue="operator@pulsemart.io"
                  placeholder="operator@domain.com"
                  className="mt-2 w-full rounded-2xl border border-input bg-muted/40 px-4 py-3 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
                />
              </div>
            </div>
          </fieldset>

          {/* Блок 2: Логистика и адрес доставки */}
          <fieldset className="space-y-6 rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-xs">
            <p className="px-2 text-xs font-bold uppercase tracking-wider text-foreground">
              02 // Logistics &amp; Dispatch Sector
            </p>

            {/* Выбор способа доставки */}
            <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <label className="relative flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-primary bg-primary/5 p-4 transition-all">
                <input
                  type="radio"
                  name="shippingMethod"
                  value="courier"
                  defaultChecked
                  className="mt-1 accent-primary"
                />
                <div>
                  <span className="block font-bold text-foreground">
                    Armored Courier // $25
                  </span>
                  <span className="mt-1 block text-[11px] text-muted-foreground">
                    Direct door-to-door insured freight (2–4 business days).
                  </span>
                </div>
              </label>

              <label className="relative flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 transition-all hover:border-ring">
                <input
                  type="radio"
                  name="shippingMethod"
                  value="terminal"
                  className="mt-1 accent-primary"
                />
                <div>
                  <span className="block font-bold text-foreground">
                    Locker Terminal // Free
                  </span>
                  <span className="mt-1 block text-[11px] text-muted-foreground">
                    Automated 24/7 pickup point via encrypted PIN code.
                  </span>
                </div>
              </label>
            </div>

            {/* Поля адреса */}
            <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-6">
              <div className="sm:col-span-3">
                <label
                  htmlFor="country"
                  className="block font-medium text-muted-foreground"
                >
                  Country / Region *
                </label>
                <select
                  id="country"
                  name="country"
                  defaultValue="UA"
                  className="mt-2 w-full rounded-2xl border border-input bg-muted/40 px-4 py-3 text-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
                >
                  <option value="UA">Ukraine</option>
                  <option value="PL">Poland</option>
                  <option value="DE">Germany</option>
                  <option value="US">United States</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="city"
                  className="block font-medium text-muted-foreground"
                >
                  City *
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  placeholder="Kyiv / Lviv..."
                  className="mt-2 w-full rounded-2xl border border-input bg-muted/40 px-4 py-3 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="address"
                  className="block font-medium text-muted-foreground"
                >
                  Street Address / Terminal ID *
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  required
                  placeholder="Street, building, apt..."
                  className="mt-2 w-full rounded-2xl border border-input bg-muted/40 px-4 py-3 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="postal-code"
                  className="block font-medium text-muted-foreground"
                >
                  Postal Code *
                </label>
                <input
                  id="postal-code"
                  name="postalCode"
                  type="text"
                  required
                  placeholder="01001"
                  className="mt-2 w-full rounded-2xl border border-input bg-muted/40 px-4 py-3 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
                />
              </div>
            </div>
          </fieldset>

          {/* Блок 3: Выбор платежного шлюза */}
          <fieldset className="space-y-4 rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-xs">
            <p className="px-2 text-xs font-bold uppercase tracking-wider text-foreground">
              03 // Settlement Protocol
            </p>

            <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border-2 border-primary bg-primary/5 p-4 transition-all">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    defaultChecked
                    className="accent-primary"
                  />
                  <span className="font-bold text-foreground">
                    Credit / Debit Card
                  </span>
                </div>
                <CreditCard className="h-4 w-4 text-primary" />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-border bg-muted/40 p-4 transition-all hover:border-ring">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="crypto"
                    className="accent-primary"
                  />
                  <span className="font-bold text-muted-foreground">
                    Crypto Escrow (USDT)
                  </span>
                </div>
                <Cpu className="h-4 w-4 text-muted-foreground" />
              </label>
            </div>
          </fieldset>
        </div>

        {/* ================= RIGHT COLUMN: ORDER SUMMARY (STICKY) ================= */}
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
                <dd className="font-medium text-foreground">
                  ${shippingCost}.00
                </dd>
              </div>
              <div className="flex justify-between border-t border-border pt-3 text-base font-bold text-foreground">
                <dt>Total Due:</dt>
                <dd className="text-xl text-primary">${totalAmount}.00 USD</dd>
              </div>
            </dl>

            <button
              type="submit"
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
      </form>
    </div>
  );
}
