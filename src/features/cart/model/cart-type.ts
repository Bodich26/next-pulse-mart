import { Product } from "@/entities/product";

export type ProductInCart = Pick<
  Product,
  "id" | "slug" | "title" | "sku" | "price" | "image"
>;

export type CartItem = {
  product: ProductInCart;
  quantity: number;
};
