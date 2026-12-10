"use client";
import { Button, Field, FieldError, FieldGroup, Input } from "@/shared";
import { Controller } from "react-hook-form";
import { useSubscriptionFrom } from "../model/use-subscription-form";

export const EmailSubscriptionForm = () => {
  const { formSubscription, handleSubscription, isSubmitting, submitResult } =
    useSubscriptionFrom();
  return (
    <div className="lg:col-span-5 text-xs space-y-2">
      <form
        id={"form-rhf-subscribe"}
        onSubmit={formSubscription.handleSubmit(handleSubscription)}
        className="flex flex-col gap-3 sm:flex-row "
      >
        <FieldGroup>
          <Controller
            name="email"
            control={formSubscription.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Input
                  {...field}
                  id="form-rhf-subscribe-email"
                  type="email"
                  aria-invalid={fieldState.invalid}
                  placeholder="you@domain.com"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <Button
          type="submit"
          className="px-6"
          form="form-rhf-subscribe"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Subscribing..." : "Subscribe"}
        </Button>
      </form>
      {submitResult?.ok && (
        <p role="status" className="text-emerald-600 font-medium">
          {submitResult.message}
        </p>
      )}

      {submitResult &&
        !submitResult.ok &&
        !formSubscription.formState.errors.email && (
          <p role="alert" className="text-destructive font-medium">
            {submitResult.message}
          </p>
        )}
    </div>
  );
};
