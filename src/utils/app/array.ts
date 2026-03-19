import { PetTypeSearchForm } from "@/types/pets.types";

const PET_TYPE_NAMES = {
  "4c0abcd1-d549-4748-ab65-f8399b79c871": "Perro",
  "0607f6f8-3d1c-4842-afd8-ea199b6f1dcf": "Gato",
};

const PET_TYPE_IDS = {
  Perro: "4c0abcd1-d549-4748-ab65-f8399b79c871",
  Gato: "0607f6f8-3d1c-4842-afd8-ea199b6f1dcf",
};

export const getPetTypeString = (selectedPets: PetTypeSearchForm[]) => {
  const types = selectedPets.map(
    (pet) => PET_TYPE_NAMES[pet.id as keyof typeof PET_TYPE_NAMES]
  );

  if (types.includes("Perro") && types.includes("Gato")) {
    return "Ambos";
  }
  return types.join(", ");
};
