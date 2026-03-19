import {
  createLengthSchema,
  dniNumberSchema,
  imageSchema,
  phoneNumberSchema,
  requiredString,
} from "@/app/cuidador/perfil/schemas/baseSchema";
import { Locale } from "@/constants/Global";
import { z } from "zod";

const locationSchema = z.object({
  address: requiredString.nullable().refine((value) => value !== null, {
    message: "Obligatorio",
  }),
  postalCode: z
    .string()
    .min(4, "Obligatorio")
    .nullable()
    .refine((value) => value !== null, {
      message: "Obligatorio",
    }),
});

export const aboutUserSchema = (locale: Locale) => {
  const SCHEMA_MAP = {
    ar: {
      docuLength: 8,
      docuName: "DNI",
    },
    mx: {
      docuLength: 18,
      docuName: "CURP",
    },
  };

  const { docuLength, docuName } = SCHEMA_MAP[locale];

  return z.object({
    photoUrl: imageSchema.nullable().refine((value) => value !== null, {
      message: "Obligatorio",
    }),
    firstName: requiredString.nullable().refine((value) => value !== null, {
      message: "Obligatorio",
    }),
    lastName: requiredString.nullable().refine((value) => value !== null, {
      message: "Obligatorio",
    }),
    sex: z
      .enum(["MALE", "FEMALE"], { required_error: "Obligatorio" })
      .nullable()
      .refine((value) => value !== null, {
        message: "Obligatorio",
      }),
    birthday: requiredString.nullable().refine((value) => value !== null, {
      message: "Obligatorio",
    }),
    // phone: phoneNumberSchema.nullable().refine((value) => value !== null, {
    //   message: "Obligatorio",
    // }),
    dni: createLengthSchema(
      docuLength,
      `El ${docuName} debe tener menos de ${docuLength} caracteres`
    )
      .nullable()
      .refine((value) => value, {
        message: "Obligatorio",
      }),
    locations: z
      .array(locationSchema)
      .min(1, { message: "Al menos una ubicación es obligatoria" }),
    email: z.string().email("Correo electrónico inválido").nullable(),
  });
};

export type AboutUserSchema = z.infer<ReturnType<typeof aboutUserSchema>>;
