import { TOrderLineItem } from "../model/order-type";

type OrderCardProps = {
  item: TOrderLineItem;
};

export const OrderCard = ({ item }: OrderCardProps) => {
  return (
    <div className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
      <div>
        <span className="text-[11px] text-muted-foreground">
          {item.sku} · Qty: {item.qty}
        </span>
        <p className="font-semibold text-foreground">{item.title}</p>
      </div>
      <span className="font-medium text-muted-foreground">
        ${item.price * item.qty}.00
      </span>
    </div>
  );
};
