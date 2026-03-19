import { PetInProgress } from "@/types/pets.types";
import React, { useEffect } from "react";
import Item from "./Item";
import Input from "@/app/components/Input";
import Switch from "@/app/components/Switch";
import TextArea from "@/app/components/TextArea";
import { useScrollTo } from "@/hooks/useScrollTo";

interface FormStep2 {
  pet?: PetInProgress;
  handleChange: (changes: Partial<PetInProgress>) => void;
  errors: Partial<Record<keyof PetInProgress, string>>;
}

export default function FormStep2({ pet, handleChange, errors }: FormStep2) {
  useScrollTo("top");

  return (
    <div className="grid md:grid-cols-4 gap-8">
      <div className="text-balance">
        <h2 className="font-bold sm:text-2xl text-3xl text-primary-800">
          Algunas preguntas sobre tu mascota
        </h2>
        <p className="font-regular sm:text-base text-lg text-grey-500">
          Estas preguntas nos ayudarán a entender sus necesidades específicas,
          su personalidad y cualquier requerimiento especial que pueda tener.
        </p>
      </div>
      <div className="col-span-3 flex flex-col gap-8">
        <div className="grid md:grid-cols-2 gap-4">
          <Item label="¿Cómo se lleva con otras personas? (Niños y adultos)">
            <Input
              borderRadius="rounded-md"
              placeholder="Ej: Bien super cariñoso/ mal, si no te conoce te muerde"
              value={pet?.relationWithOtherPeople || ""}
              onChange={(e) =>
                handleChange({ relationWithOtherPeople: e.target.value })
              }
              error={!!errors.relationWithOtherPeople}
              errorMessage={errors.relationWithOtherPeople}
            />
          </Item>
          <Item label="¿Cómo se lleva con otros animales? (Gatos, perros)">
            <Input
              borderRadius="rounded-md"
              placeholder="Ej: Juega con otras mascotas, muerde jugando"
              value={pet?.relationWithOtherPets || ""}
              onChange={(e) => {
                handleChange({ relationWithOtherPets: e.target.value });
              }}
              error={!!errors.relationWithOtherPets}
              errorMessage={errors.relationWithOtherPets}
            />
          </Item>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex flex-col justify-between gap-8">
            <Item label="¿Está castrado?">
              <Switch
                onChange={(value) => {
                  handleChange({ isNeutered: value as boolean | undefined });
                }}
                options={[
                  {
                    label: "Si",
                    value: true,
                  },
                  {
                    label: "No se",
                    value: null,
                  },
                  {
                    label: "No",
                    value: false,
                  },
                ]}
                activeValue={pet?.isNeutered as boolean | undefined}
                error={errors.isNeutered}
              />
            </Item>
            <Item label="Medicaciones" optional>
              <Input
                borderRadius="rounded-md"
                placeholder="Ej: insulina cada 12hs"
                value={pet?.medication || ""}
                onChange={(e) => handleChange({ medication: e.target.value })}
              />
            </Item>
          </div>
          <Item label="Información adicional" optional>
            <TextArea
              rows={7}
              placeholder="Tiene una patita lastimada. Cuidado con el pecho porque tiene unos granitos que le duelen"
              value={pet?.additionalInfo || ""}
              onChange={(e) => {
                handleChange({ additionalInfo: e.target.value });
              }}
            />
          </Item>
        </div>
      </div>
    </div>
  );
}
