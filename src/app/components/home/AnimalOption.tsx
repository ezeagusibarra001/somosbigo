import React from "react";
import CardTypeAnimal from "./CardTypeAnimal";

export default function AnimalOption({
  handlePetChange,
  selectedPets,
}: {
  handlePetChange: (petType: string) => void;
  selectedPets: string[];
}) {
  return (
    <div className="mb-4 flex flex-col items-start justify-start">
      <label htmlFor="petType" className="font-semibold text-primary-500">
        Para mí:
      </label>
      <div className="grid grid-cols-3 gap-4 sm:flex-row justify-center mt-2 text-primary-500 w-full">
        <CardTypeAnimal
          handlePetChange={handlePetChange}
          petType="Perro"
          petSelected={selectedPets.includes("Perro")}
        />
        <CardTypeAnimal
          handlePetChange={handlePetChange}
          petType="Gato"
          petSelected={selectedPets.includes("Gato")}
        />
        <CardTypeAnimal
          handlePetChange={handlePetChange}
          petType="Ambos"
          petSelected={selectedPets.includes("Ambos")}
        />
      </div>
    </div>
  );
}
