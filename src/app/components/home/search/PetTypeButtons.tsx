import { PET_SIZE, PET_TYPE, SERVICES } from "@/constants/Services";
import { PetTypeSearchForm } from "@/types/pets.types";
import React from "react";
import Icon from "../../Icon";
import { IconName } from "@/types/icon.types";
import { classNames } from "@/utils/app/className";
import { useApp } from "@/context/AppContext";

interface PetTypeButtonsProps {
  value: PetTypeSearchForm[];
  onChange: (newValue: PetTypeSearchForm[]) => void;
  petService: string;
}

export default function PetTypeButtons({
  value,
  onChange,
  petService,
}: PetTypeButtonsProps) {
  const { form, setForm } = useApp();

  const togglePetSelection = (petTypeId: string) => {
    onChange(
      value.some((p) => p.id === petTypeId)
        ? value.filter((p) => p.id !== petTypeId)
        : [...value, { id: petTypeId, qty: 1 }]
    );
  };

  const updatePetQty = (
    petTypeId: string,
    qtyChange: number,
    size?: string // nuevo parámetro opcional para el tamaño
  ) => {
    onChange(
      value
        .map((p) =>
          p.id === petTypeId
            ? {
                ...p,
                qty: Math.max(0, p.qty + qtyChange),
                size: size || p.size,
              }
            : p
        )
        .filter((p) => p.qty > 0)
    );
  };

  const getPetQty = (petTypeId: string) => {
    return value.find((p) => p.id === petTypeId)?.qty || 0;
  };

  const petTypes = [
    { id: PET_TYPE["dog"], label: "Perro" },
    { id: PET_TYPE["cat"], label: "Gato" },
  ];

  const SIZES_ARRAY = [
    {
      icon: "sm-dog",
      label: "Pequeño",
      extra: "1 a 10kg",
      style: "w-5 h-5",
    },
    {
      icon: "md-dog",
      label: "Mediano",
      extra: "11 a 25kg",
      style: "w-8 h-8",
    },
    {
      icon: "lg-dog",
      label: "Grande",
      extra: "26 a 44kg",
      style: "w-8 h-8",
    },
    {
      icon: "xl-dog",
      label: "Muy grande",
      extra: "45kg o mas",
      style: "w-8 h-8",
    },
  ];

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col md:flex-row gap-4 w-full">
        {petTypes
          .filter((pet) =>
            petService === SERVICES["paseos"]
              ? pet.id === PET_TYPE["dog"]
              : true
          )
          .map((pet) => (
            <div key={pet.id} className="w-full flex gap-4 font-regular">
              <button
                data-testid={`pet-type-${pet.label}`}
                onClick={() => togglePetSelection(pet.id)}
                className={`text-grey-400 border border-text-grey-400 w-full pb-2 pt-3 rounded-lg ${
                  value.some((p) => p.id === pet.id)
                    ? "border-primary-500 bg-primary-500/10  text-primary-500"
                    : ""
                }`}
              >
                {pet.label}
              </button>
              {value.some((p) => p.id === pet.id) && (
                <div className="flex text-grey-400 border border-text-grey-400 px-4 rounded-lg gap-4">
                  <button onClick={() => updatePetQty(pet.id, -1)}>-</button>
                  <button className="font-bold">{getPetQty(pet.id)}</button>
                  <button onClick={() => updatePetQty(pet.id, 1)}>+</button>
                </div>
              )}
            </div>
          ))}
      </div>
      {value.find((sp) => sp.id === PET_TYPE["dog"]) && (
        <>
          <h4 className="font-regular text-primary-500">
            Tamaño de tu mascota más grande:
          </h4>
          <div className="grid w-full gap-4 grid-cols-2 sm:grid-cols-4">
            {SIZES_ARRAY.map((s) => (
              <div
                key={s.icon}
                className={classNames(
                  value.find((sp) => sp.id === PET_TYPE["dog"])?.size ===
                    s.label
                    ? "border-primary-500 bg-primary-500/10 text-primary-500"
                    : "border-background-stroke text-grey-400",
                  "cursor-pointer flex flex-col justify-center items-center border rounded-lg p-2 w-full transition-all duration-300 ease-in-out"
                )}
                onClick={() => {
                  updatePetQty(PET_TYPE["dog"], 0, s.label);
                  setForm({
                    ...form,
                    maxPetSize: PET_SIZE[s.label as keyof typeof PET_SIZE],
                  });
                }}
              >
                <div
                  className={classNames(
                    s.style,
                    "rounded-full flex items-center justify-center"
                  )}
                >
                  <Icon name={s.icon as IconName} />
                </div>
                <div className="text-center text-grey-400 flex flex-col gap-0">
                  <p className="mt-2 font-regular">{s.label}</p>
                  <span className="text-sm font-light">{s.extra}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
