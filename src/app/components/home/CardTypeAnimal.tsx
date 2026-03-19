import React from "react";

interface CardTypeAnimalProps {
  petType: string;
  handlePetChange: (petType: string) => void;
  petSelected: boolean;
}

export default function CardTypeAnimal({
  petType,
  handlePetChange,
  petSelected,
}: CardTypeAnimalProps) {
  const active = petSelected
    ? "border-primary-500 bg-primary-500 text-white"
    : "border-primary-500";
  return (
    <div
      className={`flex flex-col items-center border-2 ${active} rounded-lg p-2 cursor-pointer w-full flex-grow sm:flex-grow-0 mb-2 sm:mb-0`}
      onClick={() => handlePetChange(petType)}
    >
      <input
        type="radio"
        value={petType}
        checked={petSelected}
        onChange={() => handlePetChange(petType)}
        className="sr-only"
        name="petType"
      />
      <div className="text-center w-full">{petType}</div>
    </div>
  );
}
