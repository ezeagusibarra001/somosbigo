import { TrashIcon } from "@heroicons/react/24/outline";
import React from "react";
import { Cat, Pet } from "@/types/global.types";
import GroupDropDown from "./GroupDropDown";

type GroupRowDogProps = {
  cat: Cat;
  deleteCat: (
    event: React.MouseEvent<HTMLButtonElement>,
    index: number,
    pet: Pet
  ) => void;
  index: number;
  updateCat: (cat: Cat, index: number, pet: Pet) => void;
  disabledDelete: boolean;
};

export default function GroupRowCat({
  cat,
  deleteCat,
  index,
  updateCat,
  disabledDelete,
}: GroupRowDogProps) {
  const handleDropdownChange = (field: string, value: string | null) => {
    const updatedDog = { ...cat, [field]: value };
    updateCat(updatedDog, index, "cat");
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
            value: cat?.age ?? null,
          },
        ]}
      />
      <button
        disabled={disabledDelete}
        onClick={(e) => {
          deleteCat(e, index, "cat");
        }}
      >
        <TrashIcon className="w-8 text-primary-800" />
      </button>
    </div>
  );
}
