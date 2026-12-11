import { CheckoutFormData } from "./checkout-order-schema";

export type TCheckoutActionResult =
  | {
      ok: true;
      message: string;
    }
  | {
      ok: false;
      message: string;
      field?: keyof CheckoutFormData;
    };
