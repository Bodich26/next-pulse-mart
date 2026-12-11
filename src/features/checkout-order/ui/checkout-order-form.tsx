"use client";
import {
  Card,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared";
import { Cpu, CreditCard } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";
import { useCheckoutForm } from "../model/use-checkout-form";
import { CheckoutFormData } from "../model/checkout-order-schema";
import { TCheckoutActionResult } from "../model/checkout-order-type";

const COUNTRY_LABELS = {
  UA: "Ukraine",
  PL: "Poland",
  DE: "Germany",
  US: "United States",
} as const;

type CheckoutOrderFromProps = {
  onSubmit: (values: CheckoutFormData) => Promise<void>;
  submitResult: TCheckoutActionResult | null;
};

export const CheckoutOrderFrom = ({
  onSubmit,
  submitResult,
}: CheckoutOrderFromProps) => {
  const form = useFormContext<CheckoutFormData>();

  return (
    <form
      id="checkout-form"
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="space-y-8 lg:col-span-7"
    >
      {/* Блок 1: Идентификация получателя */}
      <Card className="space-y-1 p-8">
        <p className="px-2 text-xs font-bold uppercase tracking-wider text-foreground">
          01 // Recipient Identification
        </p>

        <FieldGroup className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
          <Controller
            name="fullName"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="checkout-full-name"
                  className="text-muted-foreground"
                >
                  Full Name / Callsign *
                </FieldLabel>
                <Input
                  {...field}
                  id="checkout-full-name"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter full name"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="checkout-phone"
                  className="text-muted-foreground"
                >
                  Contact Phone *
                </FieldLabel>
                <Input
                  {...field}
                  id="checkout-phone"
                  type="tel"
                  aria-invalid={fieldState.invalid}
                  placeholder="+380 (XX) XXX-XX-XX"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="sm:col-span-2"
              >
                <FieldLabel
                  htmlFor="checkout-email"
                  className="text-muted-foreground"
                >
                  Email for Telemetry &amp; Tracking *
                </FieldLabel>
                <Input
                  {...field}
                  id="checkout-email"
                  type="email"
                  aria-invalid={fieldState.invalid}
                  placeholder="operator@domain.com"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </Card>

      {/* Блок 2: Логистика и адрес доставки */}
      <Card className="space-y-1 p-8 text-card-foreground shadow-xs">
        <p className="px-2 text-xs font-bold uppercase tracking-wider text-foreground">
          02 // Logistics &amp; Dispatch Sector
        </p>

        {/* Выбор способа доставки */}
        <Controller
          name="shippingMethod"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <RadioGroup
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
                className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2"
              >
                <FieldLabel
                  htmlFor="shipping-courier"
                  className={`border-2 relative flex cursor-pointer items-start gap-3 rounded-2xl p-4 font-normal transition-all ${
                    field.value === "courier"
                      ? "border-primary bg-primary/5"
                      : "border-border bg-muted/40 hover:border-ring"
                  }`}
                >
                  <RadioGroupItem
                    value="courier"
                    id="shipping-courier"
                    className="mt-1"
                  />
                  <div>
                    <span className="block font-bold text-foreground">
                      Armored Courier // $25
                    </span>
                    <span className="mt-1 block text-[11px] text-muted-foreground">
                      Direct door-to-door insured freight (2–4 business days).
                    </span>
                  </div>
                </FieldLabel>

                <FieldLabel
                  htmlFor="shipping-terminal"
                  className={`border relative flex cursor-pointer items-start gap-3 rounded-2xl p-4 font-normal transition-all ${
                    field.value === "terminal"
                      ? "border-primary bg-primary/5"
                      : "border-border bg-muted/40 hover:border-ring"
                  }`}
                >
                  <RadioGroupItem
                    value="terminal"
                    id="shipping-terminal"
                    className="mt-1"
                  />
                  <div>
                    <span className="block font-bold text-foreground">
                      Locker Terminal // Free
                    </span>
                    <span className="mt-1 block text-[11px] text-muted-foreground">
                      Automated 24/7 pickup point via encrypted PIN code.
                    </span>
                  </div>
                </FieldLabel>
              </RadioGroup>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Поля адреса */}
        <FieldGroup className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-6">
          <Controller
            name="country"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="sm:col-span-3"
              >
                <FieldLabel
                  htmlFor="checkout-country"
                  className="text-muted-foreground"
                >
                  Country / Region *
                </FieldLabel>
                <Select
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    id="checkout-country"
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(COUNTRY_LABELS).map(([code, label]) => (
                      <SelectItem key={code} value={code} className="text-xs">
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="city"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="sm:col-span-3"
              >
                <FieldLabel
                  htmlFor="checkout-city"
                  className="text-muted-foreground"
                >
                  City *
                </FieldLabel>
                <Input
                  {...field}
                  id="checkout-city"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Kyiv / Lviv..."
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="address"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="sm:col-span-4"
              >
                <FieldLabel
                  htmlFor="checkout-address"
                  className="text-muted-foreground"
                >
                  Street Address / Terminal ID *
                </FieldLabel>
                <Input
                  {...field}
                  id="checkout-address"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Street, building, apt..."
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="postalCode"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="sm:col-span-2"
              >
                <FieldLabel
                  htmlFor="checkout-postal-code"
                  className="text-muted-foreground"
                >
                  Postal Code *
                </FieldLabel>
                <Input
                  {...field}
                  id="checkout-postal-code"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="01001"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </Card>

      {/* Блок 3: Выбор платежного шлюза */}
      <Card className="space-y-1 p-8 text-card-foreground shadow-xs">
        <p className="px-2 text-xs font-bold uppercase tracking-wider text-foreground">
          03 // Settlement Protocol
        </p>

        <Controller
          name="paymentMethod"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <RadioGroup
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
                className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2"
              >
                <FieldLabel
                  htmlFor="payment-card"
                  className={`w-full border flex cursor-pointer items-center justify-between rounded-2xl p-4 font-normal transition-all ${
                    field.value === "card"
                      ? "border-primary bg-primary/5"
                      : "border-border bg-muted/40 hover:border-ring"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="card" id="payment-card" />
                    <span className="font-bold text-foreground">
                      Credit / Debit Card
                    </span>
                  </div>
                  <CreditCard className="h-4 w-4 text-primary" />
                </FieldLabel>

                <FieldLabel
                  htmlFor="payment-crypto"
                  className={`w-full border flex cursor-pointer items-center justify-between rounded-2xl p-4 font-normal transition-all ${
                    field.value === "crypto"
                      ? "border-primary bg-primary/5"
                      : "border-border bg-muted/40 hover:border-ring"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="crypto" id="payment-crypto" />
                    <span
                      className={`font-bold ${
                        field.value === "crypto"
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      Crypto Escrow (USDT)
                    </span>
                  </div>
                  <Cpu
                    className={`h-4 w-4 ${
                      field.value === "crypto"
                        ? "text-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                </FieldLabel>
              </RadioGroup>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </Card>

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
