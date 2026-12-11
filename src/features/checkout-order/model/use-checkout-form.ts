"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { checkoutSchema, CheckoutFormData } from "./checkout-order-schema";
import { TCheckoutActionResult } from "./checkout-order-type";

export const useCheckoutForm = () => {
  const [submitResult, setSubmitResult] =
    useState<TCheckoutActionResult | null>(null);

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      shippingMethod: "courier",
      country: "UA",
      city: "",
      address: "",
      postalCode: "",
      paymentMethod: "card",
      promoCode: "",
    },
  });

  const { isSubmitting } = form.formState;

  const handleCheckout = async (values: CheckoutFormData) => {
    setSubmitResult(null);

    try {
      // Подключи сюда свой Server Action / API mutation, например:
      // const result = await submitCheckoutAction(values);
      void values;

      const result: TCheckoutActionResult = {
        ok: true,
        message: "Order parameters validated and queued.",
      };

      if (!result.ok) {
        if (result) {
          form.setError(result, {
            type: "server",
            message: result,
          });
        }
        setSubmitResult(result);
        return;
      }

      form.reset();
      setSubmitResult(result);
    } catch {
      setSubmitResult({
        ok: false,
        message: "Network or server error. Try again later.",
      });
    }
  };

  return {
    form,
    handleCheckout,
    isSubmitting,
    submitResult,
  };
};
