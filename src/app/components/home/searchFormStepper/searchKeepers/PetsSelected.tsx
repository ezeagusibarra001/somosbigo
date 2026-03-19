import React, { useEffect, useState } from "react";
import PetTypeButtons from "../../search/PetTypeButtons";
import { useSearchForm } from "@/context/SearchFormContext";
import { petsSelectedSchema } from "@/app/components/home/searchFormStepper/searchKeepers/validationSchema";
import ErrorLabel from "@/app/components/ErrorLabel";
import { PetTypeSearchForm } from "@/types/pets.types";
import Col from "@/app/components/Col";

export default function PetsSelected() {
  const { searchKeeperState, setSearchKeeperState } = useSearchForm();
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  // Function to validate and update state
  const validateAndSetState = (updatedState: typeof searchKeeperState) => {
    const result = petsSelectedSchema.safeParse(updatedState);
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
    } else {
      setErrors({});
    }
    setSearchKeeperState(updatedState);
  };

  useEffect(() => {
    validateAndSetState(searchKeeperState);
  }, []);

  return (
    <Col gap="xs">
      <PetTypeButtons
        value={searchKeeperState.selectedPets}
        onChange={(selectedPets) => {
          validateAndSetState({
            ...searchKeeperState,
            selectedPets: selectedPets as PetTypeSearchForm[],
          });
        }}
        petService={searchKeeperState.petService}
      />
      <ErrorLabel
        errorMessage={errors.selectedPets?.[0] || ""}
        showErrorMessage={!!errors.selectedPets?.length}
      />
      <ErrorLabel
        errorMessage={errors.petService?.[0] || ""}
        showErrorMessage={!!errors.petService?.length}
      />
    </Col>
  );
}
