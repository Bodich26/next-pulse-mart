import { CartItem } from "./cart-type";

export const calcCartSubtotal = (items: readonly CartItem[]): number =>
  items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
