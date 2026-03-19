import { z } from "zod";

export const petSchema = z.object({
  image: z.union([
    z.string({ required_error: "Obligatorio" }),
    z
      .object({
        name: z.string(),
        type: z.string(),
        size: z.number(),
      })
      .passthrough(),
  ]),
  name: z.string().min(1, "Obligatorio"),
  phone: z.string().min(1, "Obligatorio"),
  birthday: z.string({ required_error: "Obligatorio" }),
  qrId: z.string().optional(),
  sex: z.enum(["MALE", "FEMALE"], { required_error: "Obligatorio" }),
  petTypeId: z.string({ required_error: "Obligatorio" }),
  petSizeId: z.string({ required_error: "Obligatorio" }),
  breed: z.union([z.string(), z.null()]).optional(),
  province: z.union([
    z.string({ required_error: "Obligatorio" }),
    z.null({ required_error: "Obligatorio" }),
  ]),
  locality: z.union([
    z.string({ required_error: "Obligatorio" }),
    z.null({ required_error: "Obligatorio" }),
  ]),
  food: z.string().optional(),
  relationWithOtherPeople: z.string().min(1, { message: "Obligatorio" }),
  relationWithOtherPets: z.string().min(1, { message: "Obligatorio" }),
  isNeutered: z.union([
    z.boolean({ required_error: "Obligatorio" }),
    z.null({ required_error: "Obligatorio" }),
  ]),
});

export type PetInProgress = z.infer<typeof petSchema>;

export const secondStepArray = [
  "relationWithOtherPeople",
  "relationWithOtherPets",
  "isNeutered",
];
