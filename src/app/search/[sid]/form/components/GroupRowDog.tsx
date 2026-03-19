import { TrashIcon } from "@heroicons/react/24/outline";
import React from "react";
import { razasDePerros } from "@/constants/Pets";
import { Dog, Pet } from "@/types/global.types";
import GroupDropDown from "./GroupDropDown";

type GroupRowDogProps = {
  dog: Dog;
  deleteDog: (
    event: React.MouseEvent<HTMLButtonElement>,
    index: number,
    pet: Pet
  ) => void;
  index: number;
  updateDog: (dog: Dog, index: number, pet: Pet) => void;
  disabledDelete: boolean;
};

export default function GroupRowDog({
  dog,
  deleteDog,
  index,
  updateDog,
  disabledDelete,
}: GroupRowDogProps) {
  const handleDropdownChange = (field: string, value: string | null) => {
    const updatedDog = { ...dog, [field]: value };
    updateDog(updatedDog, index, "dog");
  };
  return (
    <div className="flex gap-4">
      <GroupDropDown
        options={[
          {
            options: [
              { label: "0 a 1 año", value: "1" },
              { label: "1 a 3 años", value: "3" },
              { label: "3 a 6 años", value: "5" },
              { label: "Mas de 6 años", value: "6" },
            ],
            onChange: (value) => handleDropdownChange("age", value),
            placeholder: "Edad",
            rounded: "left",
            value: dog.age,
          },
          {
            options: razasDePerros.map((raza) => ({
              label: raza,
              value: raza,
            })),
            onChange: (value) => handleDropdownChange("race", value),
            placeholder: "Raza",
            rounded: "none",
            value: dog.race,
            isSearch: true,
          },
          {
            options: [
              { label: "Pequeño", value: "Pequeño" },
              { label: "Mediano", value: "Mediano" },
              { label: "Grande", value: "Grande" },
            ],
            onChange: (value) => handleDropdownChange("size", value),
            placeholder: "Tamaño",
            rounded: "right",
            value: dog.size,
          },
        ]}
      />
      <button
        disabled={disabledDelete}
        onClick={(e) => {
          deleteDog(e, index, "dog");
        }}
      >
        <TrashIcon className="w-8 text-primary-800" />
      </button>
    </div>
  );
}
