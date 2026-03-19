import { z } from "zod";
import {
  imageSchema,
  requiredString,
  optionalString,
  requiredNumber,
  optionalNumber,
} from "./baseSchema";
import { Locale, PAYMENT_DETAILS } from "@/constants/Global";
import { PaymentDetails } from "@/types/keeper.types";

const countryValidationRules = {
  mx: {
    bankCode: { required: (_?: PaymentDetails) => true },
    bankAccountType: { required: (_?: PaymentDetails) => true },
    cbu: { required: (_?: PaymentDetails) => true },
    alias: { required: (_?: PaymentDetails) => false },
  },
  ar: {
    bankCode: { required: (_?: PaymentDetails) => true },
    bankAccountType: {
      required: (paymentDetails?: PaymentDetails) => {
        return paymentDetails?.bankCode != "-001";
      },
    },
    cbu: {
      required: (paymentDetails?: PaymentDetails) =>
        paymentDetails?.bankCode != "-001",
    },
    alias: {
      required: (paymentDetails?: PaymentDetails) =>
        paymentDetails?.bankCode == "-001",
    },
  },
};

export const paymentDetailsSchema = (
  locale: Locale,
  paymentDetails?: PaymentDetails
) => {
  const countryRules = countryValidationRules[locale] || {};

  return z.object({
    frontDniImage: imageSchema.nullable().refine((value) => value !== null, {
      message: "Obligatorio",
    }),
    backDniImage: imageSchema.nullable().refine((value) => value !== null, {
      message: "Obligatorio",
    }),
    cardholder: requiredString.nullable().refine((value) => value !== null, {
      message: "Obligatorio",
    }),
    bankCode: countryRules.bankCode?.required(paymentDetails)
      ? requiredString.nullable().refine((value) => value !== null, {
          message: "El banco es obligatorio",
        })
      : optionalString.nullable(),
    bankAccountType: countryRules.bankAccountType?.required(paymentDetails)
      ? requiredNumber.nullable().refine((value) => value !== null, {
          message: "El tipo de cuenta es obligatorio",
        })
      : optionalNumber.nullable(),
    cbu: countryRules.cbu?.required(paymentDetails)
      ? requiredString
          .length(PAYMENT_DETAILS[locale]?.accountNumberLength || 22, {
            message: `Debe tener exactamente ${
              PAYMENT_DETAILS[locale]?.accountNumberLength || 22
            } caracteres`,
          })
          .nullable()
          .refine((value) => value !== null, {
            message: "El CBU es obligatorio",
          })
      : optionalString.nullable(),
    alias: countryRules.alias?.required(paymentDetails)
      ? requiredString.nullable().refine((value) => value !== null, {
          message: "El alias es obligatorio",
        })
      : optionalString.nullable(),
  });
};
