"use client";
import { useForm } from "react-hook-form";
import {
  subscriptionFormData,
  subscriptionSchema,
} from "./subscription-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { TSubscribeActionResult } from "./subscription-type";
import { subscribeAction } from "../api/subscription-action";

export const useSubscriptionFrom = () => {
  const [submitResult, setSubmitResult] =
    useState<TSubscribeActionResult | null>(null);

  const formSubscription = useForm<subscriptionFormData>({
    resolver: zodResolver(subscriptionSchema),
    defaultValues: {
      email: "",
    },
  });

  const { isSubmitting } = formSubscription.formState;

  const handleSubscription = async (values: subscriptionFormData) => {
    setSubmitResult(null);

    try {
      const result = await subscribeAction(values);

      if (!result.ok) {
        if (result.field === "email") {
          formSubscription.setError("email", {
            type: "server",
            message: result.message,
          });
        }
        setSubmitResult(result);
        return;
      }

      formSubscription.reset();
      setSubmitResult(result);
    } catch {
      setSubmitResult({
        ok: false,
        message: "Network or server error. Try again later.",
      });
    }
  };

  return { formSubscription, handleSubscription, isSubmitting, submitResult };
};
