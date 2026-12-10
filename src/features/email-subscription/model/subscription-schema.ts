import z from "zod";

export const subscriptionSchema = z.object({
  email: z.email({
    error: "Enter your current email",
  }),
});

export type subscriptionFormData = z.infer<typeof subscriptionSchema>;
