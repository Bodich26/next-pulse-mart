import { z } from "zod";

export const SHIPPING_METHODS = ["courier", "terminal"] as const;
export const PAYMENT_METHODS = ["card", "crypto"] as const;
export const COUNTRIES = ["UA", "PL", "DE", "US"] as const;

export const SHIPPING_COSTS: Record<(typeof SHIPPING_METHODS)[number], number> =
  {
    courier: 25,
    terminal: 0,
  };

export const checkoutSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter at least 2 characters")
    .max(120, "Name is too long"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid contact phone")
    .max(30, "Phone number is too long"),
  email: z.email({
    error: "Enter a valid email address",
  }),
  shippingMethod: z.enum(SHIPPING_METHODS),
  country: z.enum(COUNTRIES),
  city: z.string().trim().min(2, "Enter a city"),
  address: z.string().trim().min(3, "Enter a street address or terminal ID"),
  postalCode: z
    .string()
    .trim()
    .min(3, "Enter a postal code")
    .max(16, "Postal code is too long"),
  paymentMethod: z.enum(PAYMENT_METHODS),
  promoCode: z.string().trim().max(32, "Promo code is too long").optional(),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
