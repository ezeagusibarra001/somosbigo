import { Cat, Dog } from "@/types/global.types";
import { PetSex } from "@/types/pets.types";

export const qtyPets = (pets: Dog[] | Cat[]) => {
  if (pets[pets.length - 1].age != null) {
    return pets.length;
  } else {
    return pets.length - 1;
  }
};

export const enumSexToString = (petSex?: PetSex) => {
  if (!petSex) return "No especifica";
  const petSexMap = {
    MALE: "Macho",
    FEMALE: "Hembra",
  };
  return petSexMap[petSex];
};

export const petSizeToString = (petSize?: string) => {
  if (!petSize) return "No especifica";

  const petSizeMap: Record<string, string> = {
    small: "Pequeño",
    medium: "Mediano",
    large: "Grande",
  };

  return petSizeMap[petSize] ?? "No especifica";
};
