import {
  maxTarifasCuidadores,
  minTarifasCuidadores,
} from "@/constants/Cuidadores";
import { Locale } from "@/constants/Global";
import { SERVICES } from "@/constants/Services";
import { z } from "zod";

const petTypeSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
});

export const petServiceDataSchema = (locale: Locale) => {
  const minPricesMap = minTarifasCuidadores(locale);
  return z
    .object({
      petServiceId: z.string(),
      maxPetSize: z.string().refine((val) => val !== "", {
        message: "maxPetSize cannot be an empty string",
      }),
      price: z.union([
        z.number().min(minPricesMap[SERVICES["paseos"]], {
          message: "price cannot be less than 2000",
        }),
        z
          .string()
          .refine(
            (val) => parseFloat(val) >= minPricesMap[SERVICES["paseos"]],
            {
              message: "price cannot be less than 2000",
            }
          ),
      ]),
      distanceToTravel: z.number().nullable().optional(),
      quantityPets: z.number().optional(),
      petTypes: z.array(petTypeSchema),
    })
    .refine(
      (data) =>
        data.petServiceId === SERVICES["visitas-en-casa"] ||
        data.quantityPets !== 0,
      {
        message:
          "quantityPets is required unless petServiceId is 'visitas-en-casa'",
        path: ["quantityPets"],
      }
    )
    .refine(
      (data) =>
        data.petServiceId === SERVICES["paseos"] || data.petTypes.length > 0,
      {
        message: "petTypes cannot be empty unless petServiceId is 'paseos'",
        path: ["petTypes"],
      }
    )
    .refine(
      (data) =>
        [SERVICES["alojamiento"], SERVICES["guarderia-de-dia"]].includes(
          data.petServiceId
        ) || data.distanceToTravel !== 0,
      {
        message:
          "distanceToTravel can be null only if petServiceId is 'alojamiento' or 'guarderia-de-dia'",
        path: ["distanceToTravel"],
      }
    )
    .refine(
      (data) =>
        data.petServiceId !== SERVICES["paseos"] ||
        (data.quantityPets !== undefined && data.quantityPets <= 8),
      {
        message: "La cantidad máxima de mascotas permitida para paseos es 8",
        path: ["quantityPets"],
      }
    )
    .refine(
      (data) =>
        ![SERVICES["visitas-en-casa"], SERVICES["paseos"]].includes(
          data.petServiceId
        ) ||
        (!!data.distanceToTravel && data.distanceToTravel <= 100),
      {
        message:
          "distanceToTravel cannot be more than 100 if petServiceId is 'visitas-en-casa' or 'paseos'",
        path: ["distanceToTravel"],
      }
    )
    .refine(
      (data) => {
        const price =
          typeof data.price === "string" ? parseFloat(data.price) : data.price;
        switch (data.petServiceId) {
          case SERVICES["alojamiento"]:
            return (
              price >= minPricesMap[SERVICES["alojamiento"]] &&
              price <= maxTarifasCuidadores[SERVICES["alojamiento"]]
            );
          case SERVICES["paseos"]:
            return (
              price >= minPricesMap[SERVICES["paseos"]] &&
              price <= maxTarifasCuidadores[SERVICES["paseos"]]
            );
          case SERVICES["visitas-en-casa"]:
            return (
              price >= minPricesMap[SERVICES["visitas-en-casa"]] &&
              price <= maxTarifasCuidadores[SERVICES["visitas-en-casa"]]
            );
          case SERVICES["guarderia-de-dia"]:
            return (
              price >= minPricesMap[SERVICES["guarderia-de-dia"]] &&
              price <= maxTarifasCuidadores[SERVICES["guarderia-de-dia"]]
            );
          default:
            return true;
        }
      },
      {
        message: "El precio no esta dentro del rango permitido",
        path: ["price"],
      }
    );
};
export const servicesSchema = (locale: Locale) => {
  return z
    .array(petServiceDataSchema(locale))
    .nullable()
    .refine((value) => value !== null, {
      message: "Obligatorio",
    })
    .refine((value) => value !== null && value.length > 0, {
      message: "La lista de servicios no puede estar vacía",
    });
};

export type ServicesSchema = z.infer<ReturnType<typeof servicesSchema>>;
