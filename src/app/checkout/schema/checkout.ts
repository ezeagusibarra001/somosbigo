import { z } from "zod";

export const checkoutSchema = z.object({
  cbu: z.string().regex(/^\d{22}$/, { message: "CBU debe tener 22 dígitos" }),
  cuil: z.string().regex(/^\d{11}$/, { message: "CUIL debe tener 11 dígitos" }),
});

export const partialCheckoutSchema = checkoutSchema.partial();

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
