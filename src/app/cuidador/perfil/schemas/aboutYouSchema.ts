import { z } from "zod";
import {
  arraySchema,
  createLengthSchema,
  dniNumberSchema,
  imageSchema,
  phoneNumberSchema,
  requiredString,
} from "./baseSchema";
import { Locale } from "@/constants/Global";

export const aboutYouSchema = (locale: Locale) => {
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
    image: imageSchema.nullable().refine((value) => value !== null, {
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
    phoneNumber: phoneNumberSchema
      .nullable()
      .refine((value) => value !== null, {
        message: "Obligatorio",
      }),
    dni: createLengthSchema(
      docuLength,
      `El ${docuName} debe tener menos de ${docuLength} caracteres`
    )
      .nullable()
      .refine((value) => value, {
        message: "Obligatorio",
      }),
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
    aboutService: requiredString
      .min(20, "Debe tener al menos 20 caracteres")
      .max(300, "Debe tener como máximo 300 caracteres")
      .nullable()
      .refine((value) => value !== null, {
        message: "Obligatorio",
      }),
    aboutMe: requiredString
      .min(20, "Debe tener al menos 20 caracteres")
      .max(300, "Debe tener como máximo 300 caracteres")
      .nullable()
      .refine((value) => value !== null, {
        message: "Obligatorio",
      }),
    keeperPhotos: arraySchema.nullable().refine((value) => value !== null, {
      message: "Obligatorio",
    }),
  });
};
export type AboutYouSchema = z.infer<ReturnType<typeof aboutYouSchema>>;
