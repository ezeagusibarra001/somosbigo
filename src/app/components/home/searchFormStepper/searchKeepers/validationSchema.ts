import { PET_TYPE, SERVICES } from "@/constants/Services";
import { z } from "zod";

// Validar LocationObject
const locationObjectSchema = z.object({
  address: z.string().min(1, "La dirección es requerida."),
  location: z.object({
    lat: z.number().min(-90).max(90, "Latitud inválida."),
    lng: z.number().min(-180).max(180, "Longitud inválida."),
  }),
  address_components: z
    .array(
      z.object({
        long_name: z.string(),
        short_name: z.string(),
        types: z.array(z.string()),
      })
    )
    .min(1, "Debe contener al menos un componente de dirección."),
});

// Validar todo el estado de búsqueda
export const periodAndLocationSchema = z
  .object({
    location: z
      .union([
        locationObjectSchema, // El caso en el que la ubicación es válida
        z.literal(null), // El caso en el que es explícitamente null
      ])
      .refine(
        (loc) => loc !== null, // Valida que no sea null
        { message: "Selecciona una ubicación válida." }
      ),
    locationService: z.string().optional(),
    selectedDays: z.array(z.string()).min(1, "Selecciona al menos un día."),
    petService: z.string(), // Incluimos `petService` como parte del esquema
    serviceExecutions: z.string(),
  })
  .refine(
    (data) =>
      data.petService === SERVICES["paseos"] || data.locationService?.length,
    {
      message: "Selecciona una opción de ubicación válida.",
      path: ["locationService"],
    }
  );

export type PeriodAndLocationValidationErrors = z.inferFlattenedErrors<
  typeof periodAndLocationSchema
>["fieldErrors"];

// Validar mascotas, presupuesto y mensaje
export const petsBudgetAndMessageSchema = z.object({
  pets: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        image: z.string().optional(),
      })
    )
    .min(1, "Debes seleccionar al menos una mascota."),
  message: z
    .string()
    .max(500, "El mensaje no debe superar los 500 caracteres.")
    .optional(),
  budget: z
    .array(z.number())
    .length(1, "El presupuesto debe ser un único valor.")
    .refine((budget) => budget[0] >= 5000 && budget[0] <= 50000, {
      message: "El presupuesto debe estar entre $5,000 y $50,000.",
    }),
  name: z.string().min(1, "El nombre es requerido."),
  phone: z.string().min(4, "El teléfono es requerido."),
});

export type PetsBudgetAndMessageValidationErrors = z.inferFlattenedErrors<
  typeof petsBudgetAndMessageSchema
>["fieldErrors"];

// Validar mascotas seleccionadas
export const petsSelectedSchema = z
  .object({
    selectedPets: z
      .array(
        z.object({
          id: z.string().min(1, "El ID de la mascota es obligatorio."),
          qty: z.number().min(1, "La cantidad debe ser al menos 1."),
          size: z.string().optional(), // El tamaño es opcional, pero lo validamos más abajo
        })
      )
      .min(1, "Debes seleccionar al menos una mascota."),
    petService: z.string().min(1, "Debes seleccionar un servicio."),
  })
  .refine(
    (data) =>
      data.selectedPets.every(
        (pet) =>
          pet.id !== PET_TYPE["dog"] || (pet.id === PET_TYPE["dog"] && pet.size)
      ),
    {
      message: "El tamaño es obligatorio para perros.",
      path: ["selectedPets"],
    }
  );

export type PetsSelectedValidationErrors = z.inferFlattenedErrors<
  typeof petsSelectedSchema
>["fieldErrors"];
