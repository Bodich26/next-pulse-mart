"use client";

import {
  Button,
  Checkbox,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared";
import { ChevronRight, KeyRound, Mail, User } from "lucide-react";
import Link from "next/link";
import { Controller } from "react-hook-form";
import { useSignupForm } from "../model/use-signup-form";

export const SignupForm = () => {
  const { form, handleSignup, submitResult } = useSignupForm();

  return (
    <form
      onSubmit={form.handleSubmit(handleSignup)}
      noValidate
      className="mt-6 space-y-3 text-xs"
    >
      <FieldGroup className="space-y-1">
        {/* Full Name / Callsign */}
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor="signup-name"
                className="font-medium text-muted-foreground"
              >
                Full Name / Callsign *
              </FieldLabel>
              <InputGroup className="mt-2 h-auto rounded-2xl border-input bg-muted/40 transition-colors focus-within:border-ring focus-within:bg-background">
                <InputGroupAddon align="inline-start">
                  <User className="h-4 w-4" />
                </InputGroupAddon>
                <InputGroupInput
                  {...field}
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={fieldState.invalid}
                  placeholder="Bogdan K."
                />
              </InputGroup>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Email */}
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor="signup-email"
                className="font-medium text-muted-foreground"
              >
                Operator Email *
              </FieldLabel>
              <InputGroup className="mt-2 h-auto rounded-2xl border-input bg-muted/40 transition-colors focus-within:border-ring focus-within:bg-background">
                <InputGroupAddon align="inline-start">
                  <Mail className="h-4 w-4" />
                </InputGroupAddon>
                <InputGroupInput
                  {...field}
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={fieldState.invalid}
                  placeholder="operator@pulsemart.io"
                />
              </InputGroup>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Passwords */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="signup-password"
                  className="font-medium text-muted-foreground"
                >
                  Access Password *
                </FieldLabel>
                <InputGroup className="mt-2 h-auto rounded-2xl border-input bg-muted/40 transition-colors focus-within:border-ring focus-within:bg-background">
                  <InputGroupAddon align="inline-start">
                    <KeyRound className="h-4 w-4" />
                  </InputGroupAddon>
                  <InputGroupInput
                    {...field}
                    id="signup-password"
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={fieldState.invalid}
                    placeholder="Min. 8 characters"
                  />
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="confirmPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="signup-confirm-password"
                  className="font-medium text-muted-foreground"
                >
                  Confirm Password *
                </FieldLabel>
                <InputGroup className="mt-2 h-auto rounded-2xl border-input bg-muted/40 transition-colors focus-within:border-ring focus-within:bg-background">
                  <InputGroupAddon align="inline-start">
                    <KeyRound className="h-4 w-4" />
                  </InputGroupAddon>
                  <InputGroupInput
                    {...field}
                    id="signup-confirm-password"
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={fieldState.invalid}
                    placeholder="Repeat password"
                  />
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>

        {/* Terms */}
        <Controller
          name="terms"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="pt-1">
              <div className="flex items-start gap-2.5">
                <Checkbox
                  id="signup-terms"
                  checked={field.value}
                  onCheckedChange={(checked) =>
                    field.onChange(checked === true)
                  }
                  aria-invalid={fieldState.invalid}
                  className="mt-0.5"
                />
                <FieldLabel
                  htmlFor="signup-terms"
                  className="block cursor-pointer font-normal text-muted-foreground"
                >
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    target="_blank"
                    className="font-medium text-foreground hover:text-primary hover:underline"
                  >
                    Escrow &amp; Auction Terms
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    target="_blank"
                    className="font-medium text-foreground hover:text-primary hover:underline"
                  >
                    Telemetry Privacy Policy
                  </Link>
                  .
                </FieldLabel>
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <Button
        type="submit"
        disabled={form.formState.isSubmitting}
        className="flex h-auto w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-medium"
      >
        <span>
          {form.formState.isSubmitting
            ? "Creating Account..."
            : "Create Operator Account"}
        </span>
        <ChevronRight className="h-4 w-4" />
      </Button>

      {submitResult?.ok && (
        <p role="status" className="text-xs font-medium text-emerald-600">
          {submitResult.message}
        </p>
      )}

      {submitResult && !submitResult.ok && (
        <p role="alert" className="text-xs font-medium text-destructive">
          {submitResult.message}
        </p>
      )}
    </form>
  );
};
