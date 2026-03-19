import React, { useState, useEffect, useMemo } from "react";
import Button from "../Button";
import ServiceButton from "./search/ServiceButton";
import { IconName } from "@/types/icon.types";
import PetTypeButtons from "./search/PetTypeButtons";
import LocationNDays from "./search/LocationNDays";
import { PetTypeSearchForm } from "@/types/pets.types";
import { useApp } from "@/context/AppContext";
import { useRouter, useSearchParams } from "next/navigation";
import { useDisableBodyScroll } from "@/hooks/useDisableBodyScroll";
import { PET_SIZE_ID, PET_TYPE, SERVICES } from "@/constants/Services";

export const SERVICE_OPTIONS = [
  {
    id: SERVICES["alojamiento"],
    icon: "cucha",
    text: "Alojamiento",
    route: "/alojamiento",
  },
  {
    id: SERVICES["visitas-en-casa"],
    icon: "aDomicilio",
    text: "Cuidado a domicilio",
    route: "/visitas-en-casa",
  },
  {
    id: SERVICES["guarderia-de-dia"],
    icon: "sunDog",
    text: "Guardería de Día",
    route: "/guarderia-de-dia",
  },
  {
    id: SERVICES["paseos"],
    icon: "walkingDog",
    text: "Paseos",
    route: "/paseos",
  },
];

const PET_TYPE_NAMES = {
  "4c0abcd1-d549-4748-ab65-f8399b79c871": "Perro",
  "0607f6f8-3d1c-4842-afd8-ea199b6f1dcf": "Gato",
};

const PET_TYPE_IDS = {
  Perro: "4c0abcd1-d549-4748-ab65-f8399b79c871",
  Gato: "0607f6f8-3d1c-4842-afd8-ea199b6f1dcf",
};

export default function Search() {
  const router = useRouter();
  useDisableBodyScroll(false);
  const searchParams = useSearchParams();
  const { form } = useApp();
  const [selectedPets, setSelectedPets] = useState<PetTypeSearchForm[]>([]);
  const [selectedService, setSelectedService] = useState<string>("");

  useEffect(() => {
    const petService = searchParams.get("petService");
    const petType = searchParams.get("petType");
    if (petService) {
      const serviceOption = SERVICE_OPTIONS.find((so) =>
        so.route.includes(petService)
      );
      if (serviceOption) {
        setSelectedService(serviceOption.route);
      }
    }

    if (petType) {
      if (petType === "Ambos") {
        setSelectedPets([
          {
            id: PET_TYPE_IDS["Perro"],
            qty: 1,
            size: PET_SIZE_ID[form.maxPetSize as keyof typeof PET_SIZE_ID],
          },
          { id: PET_TYPE_IDS["Gato"], qty: 1 },
        ]);
      } else {
        const petId = PET_TYPE_IDS[petType as keyof typeof PET_TYPE_IDS];
        if (petId) {
          setSelectedPets([
            {
              id: petId,
              qty: 1,
              size: PET_SIZE_ID[form.maxPetSize as keyof typeof PET_SIZE_ID],
            },
          ]);
        }
      }
    }
  }, [searchParams]);

  const isFormComplete = useMemo(() => {
    const { address, selectedDays, checkin, checkout } = form;

    return (
      address !== null &&
      selectedDays.length > 0 &&
      checkin !== "" &&
      checkout !== "" &&
      selectedPets.length > 0 &&
      selectedService !== "" &&
      selectedPets.every(
        (sp) =>
          sp.id !== PET_TYPE["dog"] || (sp.id === PET_TYPE["dog"] && !!sp.size)
      )
    );
  }, [form, selectedPets, selectedService]);

  const getPetTypeString = () => {
    const types = selectedPets.map(
      (pet) => PET_TYPE_NAMES[pet.id as keyof typeof PET_TYPE_NAMES]
    );

    if (types.includes("Perro") && types.includes("Gato")) {
      return "Ambos";
    }
    return types.join(", ");
  };

  return (
    <div className="relative bg-white p-8 rounded-lg h-full flex flex-col gap-4 w-full sm:w-10/12 lg:w-2/3 mx-auto xl:w-1/2 sm:mb-4">
      <h4 className="font-regular text-primary-500">
        Estoy buscando servicio de:
      </h4>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-center mt-2">
        {SERVICE_OPTIONS.map((so) => (
          <ServiceButton
            key={so.text}
            icon={so.icon as IconName}
            text={so.text}
            callback={() => {
              setSelectedService(so.route);
            }}
            active={selectedService.includes(so.route)}
          />
        ))}
      </div>
      <h4 className="font-regular text-primary-500">Ubicación y fechas:</h4>
      <LocationNDays selectedService={selectedService} />
      <h4 className="font-regular text-primary-500">Tipo de mascota:</h4>
      {/* <PetTypeButtons
        selectedPets={selectedPets}
        setSelectedPets={setSelectedPets}
        selectedService={selectedService}
      /> */}
      <Button
        id="search-btn"
        data-testid="search-btn"
        text={"Buscar servicio"}
        onClick={() =>
          router.push(`/search/${selectedService}?type=${getPetTypeString()}`)
        }
        disabled={!isFormComplete} // Deshabilitar el botón si el formulario no está completo
      />
    </div>
  );
}
