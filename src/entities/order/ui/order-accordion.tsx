"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared";
import { TOrderRecord } from "../model/order-type";
import { OrderCard } from "./order-card";

type OrderAccordionProps = {
  orders: TOrderRecord[];
  defaultOpenAll?: boolean;
};

const getOrderKey = (order: TOrderRecord, index: number): string =>
  `${order.id}-${order.lotNumber ?? index}`;

export const OrderAccordion = ({
  orders,
  defaultOpenAll = true,
}: OrderAccordionProps) => {
  const defaultOpenValues = defaultOpenAll
    ? orders.map((order, index) => getOrderKey(order, index))
    : [];

  return (
    <Accordion defaultValue={defaultOpenValues} className="space-y-4">
      {orders.map((order, index) => {
        const itemKey = getOrderKey(order, index);

        return (
          <AccordionItem
            key={itemKey}
            value={itemKey}
            className="overflow-hidden rounded-3xl border border-border bg-card text-card-foreground shadow-xs last:border-b"
          >
            <AccordionTrigger className="flex flex-wrap items-center justify-between gap-4 p-6 text-left text-xs transition-colors hover:bg-muted/40 hover:no-underline">
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-semibold text-foreground">
                  {order.id}
                </span>
                {order.lotNumber && (
                  <span className="text-muted-foreground">
                    {order.lotNumber}
                  </span>
                )}
                <time dateTime={order.date} className="text-muted-foreground">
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
            </AccordionTrigger>

            <AccordionContent className="border-t border-border bg-muted/40 p-6 pb-6 text-xs">
              <ul className="divide-y divide-border space-y-4">
                {order.items.map((item, itemIndex) => (
                  <li key={`${itemKey}-${item.sku}-${itemIndex}`}>
                    <OrderCard item={item} />
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};
