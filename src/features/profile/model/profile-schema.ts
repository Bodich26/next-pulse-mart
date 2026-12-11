import { z } from "zod";

export const securitySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter at least 2 characters")
    .max(80, "Name is too long"),
  newPassword: z
    .string()
    .max(128, "Password is too long")
    .refine((val) => val.length === 0 || val.length >= 8, {
      message: "Password must be at least 8 characters",
    })
    .optional(),
});

export type SecurityFormData = z.infer<typeof securitySchema>;
