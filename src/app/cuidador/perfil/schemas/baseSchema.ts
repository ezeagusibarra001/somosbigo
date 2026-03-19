import { z } from "zod";
// Reusable schema for required strings
export const requiredString = z.string().min(1, "Obligatorio");
// Reusable schema for required numbers
export const requiredNumber = z.number().min(1, "Obligatorio");
// Reusable schema for optional numbers
export const optionalNumber = z.number().optional();

// Schema for the image field
export const imageSchema = z.union([
  requiredString,
  z
    .object({
      name: requiredString,
      type: requiredString,
      size: z.number(),
    })
    .passthrough(),
  z.null(), // Allow null values explicitly
]);
//Array schema
export const arraySchema = z.array(z.any()).nonempty("Obligatorio");

// Schema for phone dni
export const dniNumberSchema = z.string().max(8, {
  message: "El DNI debe tener menos de 8 caracteres",
});

// Function to create a dynamic length string schema
export const createLengthSchema = (maxLength: number, message: string) => {
  return z.string().max(maxLength, { message });
};

// Schema for phone dni
export const phoneNumberSchema = z.string().max(13, {
  message: "El telefono debe tener menos de 13 caracteres",
});

export const optionalString = z.string().optional();
