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
import { ChevronRight, KeyRound, Mail } from "lucide-react";
import Link from "next/link";
import { Controller } from "react-hook-form";
import { useLoginForm } from "../model/use-login-form";
import { LoginSso } from "./login-sso";

export const LoginForm = () => {
  const { form, handleLogin, submitResult } = useLoginForm();

  return (
    <div>
      <form
        onSubmit={form.handleSubmit(handleLogin)}
        noValidate
        className="mt-6 space-y-3 text-xs"
      >
        <FieldGroup className="space-y-1">
          {/* Email */}
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="login-email"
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
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="operator@pulsemart.io"
                  />
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {/* Password */}
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <div className="flex items-center justify-between">
                  <FieldLabel
                    htmlFor="login-password"
                    className="font-medium text-muted-foreground"
                  >
                    Access Password *
                  </FieldLabel>
                  <Link
                    href="/forgot-password"
                    className="text-[11px] font-medium text-primary hover:underline"
                  >
                    Reset key?
                  </Link>
                </div>
                <InputGroup className="mt-2 h-auto rounded-2xl border-input bg-muted/40 transition-colors focus-within:border-ring focus-within:bg-background">
                  <InputGroupAddon align="inline-start">
                    <KeyRound className="h-4 w-4" />
                  </InputGroupAddon>
                  <InputGroupInput
                    {...field}
                    id="login-password"
                    type="password"
                    autoComplete="current-password"
                    aria-invalid={fieldState.invalid}
                    placeholder="••••••••••••"
                  />
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {/* Remember session */}
          <Controller
            name="remember"
            control={form.control}
            render={({ field }) => (
              <Field orientation="horizontal" className="pt-1">
                <Checkbox
                  id="login-remember"
                  checked={field.value}
                  onCheckedChange={(checked) =>
                    field.onChange(checked === true)
                  }
                />
                <FieldLabel
                  htmlFor="login-remember"
                  className="cursor-pointer font-normal text-muted-foreground"
                >
                  Keep session active for 30 days
                </FieldLabel>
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
              ? "Authenticating..."
              : "Authenticate & Enter"}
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

      <LoginSso />
    </div>
  );
};
