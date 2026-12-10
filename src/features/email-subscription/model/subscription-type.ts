import { subscriptionFormData } from "./subscription-schema";

export type TSubscribeActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string; field?: keyof subscriptionFormData };
