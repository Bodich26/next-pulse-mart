// features/update-profile-security/ui/ProfileSecurityForm.tsx
"use client";

import {
  Button,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
} from "@/shared";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { SecurityFormData, securitySchema } from "../model/profile-schema";

type ProfileSecurityFormProps = {
  initialName: string;
};

export const ProfileSecurityForm = ({
  initialName,
}: ProfileSecurityFormProps) => {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const form = useForm<SecurityFormData>({
    resolver: zodResolver(securitySchema),
    defaultValues: {
      name: initialName,
      newPassword: "",
    },
  });

  const onSubmit = async (values: SecurityFormData) => {
    setStatusMessage(null);
    // Подключи сюда Server Action / API обновления профиля
    void values;
    form.reset({ name: values.name, newPassword: "" });
    setStatusMessage("Operator credentials updated.");
  };

  return (
    <section
      aria-labelledby="settings-section-heading"
      className="max-w-xl rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-xs"
    >
      <div className="flex items-center gap-2 border-b border-border pb-4">
        <ShieldCheck className="h-4 w-4 text-primary" />
        <h2
          id="settings-section-heading"
          className="text-sm font-bold tracking-tight text-foreground"
        >
          Operator Credentials &amp; Security
        </h2>
      </div>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-5 text-xs"
      >
        <FieldGroup className="space-y-5">
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="display-name"
                  className="text-muted-foreground"
                >
                  Callsign / Display Name
                </FieldLabel>
                <Input
                  {...field}
                  id="display-name"
                  type="text"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="newPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="new-password"
                  className="text-muted-foreground"
                >
                  New Access Password
                </FieldLabel>
                <Input
                  {...field}
                  id="new-password"
                  type="password"
                  placeholder="••••••••••••"
                  aria-invalid={fieldState.invalid}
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
          disabled={form.formState.isSubmitting}
          className="rounded-full px-6 py-3 text-xs font-medium"
        >
          {form.formState.isSubmitting ? "Saving..." : "Update Credentials"}
        </Button>

        {statusMessage && (
          <p role="status" className="text-xs font-medium text-emerald-600">
            {statusMessage}
          </p>
        )}
      </form>
    </section>
  );
};
