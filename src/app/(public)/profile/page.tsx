import Link from "next/link";
import {
  LogOut,
  Package,
  Gavel,
  Settings,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { NavTrail } from "@/shared";

// Моковые данные профиля (в продакшене загружаются из Better Auth + Prisma)
const MOCK_USER = {
  id: "USR-8492-PM",
  name: "Bohdan K.",
  email: "operator@pulsemart.io",
  role: "Verified Operator",
  joinedDate: "2026-09-14",
  displayJoined: "Sep 14, 2026",
  totalSpent: 1478,
  completedOrders: 3,
  completedDrops: 3,
};

const USER_ORDERS = [
  {
    id: "ORD-PM-9482",
    date: "2026-11-08",
    displayDate: "Nov 08, 2026",
    status: "Dispatched",
    trackingNumber: "TRK-8841209-UA",
    total: 744,
    items: [
      {
        sku: "PM-KB-001",
        title: "Cyber-Deck 75% Mechanical Keyboard",
        qty: 1,
        price: 249,
      },
      {
        sku: "PM-AU-014",
        title: "Monitor Zero Studio Headphones",
        qty: 1,
        price: 430,
      },
      {
        sku: "PM-KB-019",
        title: "Tungsten Artisan Escape Keycap",
        qty: 1,
        price: 65,
      },
    ],
  },
  {
    id: "ORD-PM-8910",
    date: "2026-10-19",
    displayDate: "Oct 19, 2026",
    status: "Delivered",
    trackingNumber: "TRK-7719044-UA",
    total: 435,
    items: [
      {
        sku: "PM-AU-022",
        title: "Analog Distortion Preamp Pedal",
        qty: 1,
        price: 215,
      },
      {
        sku: "PM-MD-031",
        title: "Industrial Heavyweight Hoodie [480GSM]",
        qty: 1,
        price: 120,
      },
      {
        sku: "PM-MD-044",
        title: "Anthology Vol. II — 180g Double Vinyl",
        qty: 1,
        price: 89,
      },
    ],
  },
];

const USER_DROPS = [
  {
    id: "ORD-PM-9483",
    lotNumber: "Lot #001",
    date: "2026-11-08",
    displayDate: "Nov 08, 2026",
    status: "Dispatched",
    trackingNumber: "TRK-8841209-UA",
    total: 6499,
    items: [
      {
        sku: "PM-KB-001",
        title: "Ibanez RGD Prestige — Custom Shop",
        qty: 1,
        price: 6499,
      },
    ],
  },
  {
    id: "ORD-PM-9483",
    lotNumber: "Lot #001",
    date: "2026-11-08",
    displayDate: "Nov 08, 2026",
    status: "Dispatched",
    trackingNumber: "TRK-8841209-UA",
    total: 6499,
    items: [
      {
        sku: "PM-KB-001",
        title: "Ibanez RGD Prestige — Custom Shop",
        qty: 1,
        price: 6499,
      },
    ],
  },
];

interface ProfilePageProps {
  searchParams: Promise<{
    tab?: string;
  }>;
}

export default async function Profile({ searchParams }: ProfilePageProps) {
  const params = await searchParams;
  const activeTab = params.tab || "orders";

  return (
    <div className="space-y-8">
      <NavTrail
        items={[
          { label: "Home", href: "/" },
          { label: "Profile", href: "/profile" },
        ]}
      />

      <section className="rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-xs">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          {/* Идентификация пользователя */}
          <div className="flex items-start gap-5">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-border bg-muted text-lg font-bold text-primary"
            >
              BK
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-0.5 font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {MOCK_USER.role}
                </span>
                <span className="text-muted-foreground">
                  ID: {MOCK_USER.id}
                </span>
              </div>

              <h1
                id="operator-dossier-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                {MOCK_USER.name}
              </h1>

              <p className="mt-1 text-xs text-muted-foreground">
                {MOCK_USER.email} · Registered:{" "}
                <time dateTime={MOCK_USER.joinedDate}>
                  {MOCK_USER.displayJoined}
                </time>
              </p>
            </div>
          </div>

          {/* Метрики и кнопка выхода */}
          <div className="flex flex-wrap items-center gap-6 border-t border-border pt-6 lg:border-t-0 lg:pt-0">
            <dl className="flex gap-6 border-r border-border pr-6 text-xs">
              <div>
                <dt className="text-[11px] font-medium text-muted-foreground">
                  Orders
                </dt>
                <dd className="mt-0.5 text-lg font-bold text-foreground">
                  {MOCK_USER.completedOrders}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-muted-foreground">
                  Orders
                </dt>
                <dd className="mt-0.5 text-lg font-bold text-foreground">
                  {MOCK_USER.completedDrops}
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-medium text-muted-foreground">
                  Total Volume
                </dt>
                <dd className="mt-0.5 text-lg font-bold text-foreground">
                  ${MOCK_USER.totalSpent}
                </dd>
              </div>
            </dl>

            <form action="/api/auth/sign-out" method="POST">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-full bg-muted px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <LogOut className="h-3.5 w-3.5 text-muted-foreground" />
                <span>Sign Out</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 2. НАВИГАЦИЯ РАЗДЕЛОВ КАБИНЕТА (TABS) */}
      <nav
        aria-label="Account Sections"
        className="flex flex-wrap gap-2 border-b border-border pb-4 text-xs font-medium"
      >
        <Link
          href="/profile?tab=orders"
          aria-current={activeTab === "orders" ? "page" : undefined}
          className={`flex items-center gap-2 rounded-full px-4 py-2.5 transition-colors ${
            activeTab === "orders"
              ? "bg-primary font-semibold text-primary-foreground shadow-xs"
              : "border border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          }`}
        >
          <Package className="h-3.5 w-3.5" />
          <span>Order History ({USER_ORDERS.length})</span>
        </Link>

        <Link
          href="/profile?tab=drops"
          aria-current={activeTab === "drops" ? "page" : undefined}
          className={`flex items-center gap-2 rounded-full px-4 py-2.5 transition-colors ${
            activeTab === "drops"
              ? "bg-primary font-semibold text-primary-foreground shadow-xs"
              : "border border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          }`}
        >
          <Gavel className="h-3.5 w-3.5" />
          <span>Drop History ({USER_DROPS.length})</span>
        </Link>

        <Link
          href="/profile?tab=settings"
          aria-current={activeTab === "settings" ? "page" : undefined}
          className={`flex items-center gap-2 rounded-full px-4 py-2.5 transition-colors ${
            activeTab === "settings"
              ? "bg-primary font-semibold text-primary-foreground shadow-xs"
              : "border border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          }`}
        >
          <Settings className="h-3.5 w-3.5" />
          <span>Security &amp; Config</span>
        </Link>
      </nav>

      {/* 3. КОНТЕНТ АКТИВНОЙ ВКЛАДКИ */}
      {activeTab === "orders" && (
        <section aria-labelledby="orders-section-heading" className="space-y-4">
          <h2
            id="orders-section-heading"
            className="text-lg font-bold tracking-tight text-foreground"
          >
            Dispatch Manifests &amp; Receipts
          </h2>

          <div className="space-y-4">
            {USER_ORDERS.map((order) => (
              <details
                key={order.id}
                open
                className="group overflow-hidden rounded-3xl border border-border bg-card text-card-foreground shadow-xs"
              >
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 p-6 text-xs transition-colors hover:bg-muted/40">
                  <div className="flex flex-wrap items-center gap-4">
                    <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />
                    <span className="font-semibold text-foreground">
                      {order.id}
                    </span>
                    <time
                      dateTime={order.date}
                      className="text-muted-foreground"
                    >
                      {order.displayDate}
                    </time>
                    <span
                      className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                        order.status === "Dispatched"
                          ? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                          : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="hidden text-muted-foreground sm:inline">
                      Tracking:{" "}
                      <strong className="font-medium text-foreground">
                        {order.trackingNumber}
                      </strong>
                    </span>
                    <span className="text-sm font-bold text-foreground">
                      ${order.total}.00
                    </span>
                  </div>
                </summary>

                {/* Детализация позиций заказа */}
                <div className="border-t border-border bg-muted/40 p-6 text-xs">
                  <ul className="divide-y divide-border">
                    {order.items.map((item) => (
                      <li
                        key={item.sku}
                        className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                      >
                        <div>
                          <span className="text-[11px] text-muted-foreground">
                            {item.sku} · Qty: {item.qty}
                          </span>
                          <p className="font-semibold text-foreground">
                            {item.title}
                          </p>
                        </div>
                        <span className="font-medium text-muted-foreground">
                          ${item.price * item.qty}.00
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </section>
      )}

      {activeTab === "drops" && (
        <section aria-labelledby="orders-section-heading" className="space-y-4">
          <h2
            id="orders-section-heading"
            className="text-lg font-bold tracking-tight text-foreground"
          >
            Dispatch Manifests &amp; Receipts
          </h2>

          <div className="space-y-4">
            {USER_DROPS.map((order) => (
              <details
                key={order.id}
                open
                className="group overflow-hidden rounded-3xl border border-border bg-card text-card-foreground shadow-xs"
              >
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 p-6 text-xs transition-colors hover:bg-muted/40">
                  <div className="flex flex-wrap items-center gap-4">
                    <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />
                    <span className="font-semibold text-foreground">
                      {order.id}
                    </span>
                    <time
                      dateTime={order.date}
                      className="text-muted-foreground"
                    >
                      {order.displayDate}
                    </time>
                    <span
                      className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                        order.status === "Dispatched"
                          ? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                          : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="hidden text-muted-foreground sm:inline">
                      Tracking:{" "}
                      <strong className="font-medium text-foreground">
                        {order.trackingNumber}
                      </strong>
                    </span>
                    <span className="text-sm font-bold text-foreground">
                      ${order.total}.00
                    </span>
                  </div>
                </summary>

                {/* Детализация позиций заказа */}
                <div className="border-t border-border bg-muted/40 p-6 text-xs">
                  <ul className="divide-y divide-border">
                    {order.items.map((item) => (
                      <li
                        key={item.sku}
                        className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                      >
                        <div>
                          <span className="text-[11px] text-muted-foreground">
                            {item.sku} · Qty: {item.qty}
                          </span>
                          <p className="font-semibold text-foreground">
                            {item.title}
                          </p>
                        </div>
                        <span className="font-medium text-muted-foreground">
                          ${item.price * item.qty}.00
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </section>
      )}

      {activeTab === "settings" && (
        <section
          aria-labelledby="settings-section-heading"
          className="max-w-xl rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-xs"
        >
          <div className="flex items-center gap-2 border-b border-border pb-4">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <h2
              id="settings-section-heading"
              className="text-sm font-bold tracking-tight text-foreground"
            >
              Operator Credentials &amp; Security
            </h2>
          </div>

          <form className="mt-6 space-y-5 text-xs">
            <div>
              <label
                htmlFor="display-name"
                className="block font-medium text-muted-foreground"
              >
                Callsign / Display Name
              </label>
              <input
                id="display-name"
                name="name"
                type="text"
                defaultValue={MOCK_USER.name}
                className="mt-2 w-full rounded-2xl border border-input bg-muted/40 px-4 py-3 text-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="new-password"
                className="block font-medium text-muted-foreground"
              >
                New Access Password
              </label>
              <input
                id="new-password"
                name="newPassword"
                type="password"
                placeholder="••••••••••••"
                className="mt-2 w-full rounded-2xl border border-input bg-muted/40 px-4 py-3 text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:bg-background focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Update Credentials
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
