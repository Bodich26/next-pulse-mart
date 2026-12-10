import { Cpu, CreditCard } from "lucide-react";

export const CheckoutOrderFrom = () => {
  return (
    <form className="space-y-8 lg:col-span-7" id="checkout-form">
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
    </form>
  );
};
