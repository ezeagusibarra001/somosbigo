import { z } from "zod";
import { arraySchema, requiredString } from "./baseSchema";

export const accommodationSchema = z.object({
  accommodationPhotos: arraySchema
    .nullable()
    .refine((value) => value !== null, {
      message: "Obligatorio",
    }),
  locationDescription: requiredString
    .min(20, "Debe tener al menos 20 caracteres")
    .max(300, "Debe tener como máximo 300 caracteres")
    .nullable()
    .refine((value) => value !== null, {
      message: "Obligatorio",
    }),
  hasKids: z.boolean(),
  hasPet: z.boolean(),
  locationType: z
    .enum(
      ["casa", "departamento", "departamento-con-balcon", "casa-con-patio"],
      { required_error: "Obligatorio" }
    )
    .nullable()
    .refine((value) => value !== null, {
      message: "Obligatorio",
    }),
});

export type AccommodationSchema = z.infer<typeof accommodationSchema>;
