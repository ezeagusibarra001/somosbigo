import Col from "@/app/components/Col";
import Places from "@/app/components/Places";
import RadioButtonsGroup from "@/app/components/RadioButtonsGroup";
import { SERVICES } from "@/constants/Services";
import { useSearchForm } from "@/context/SearchFormContext";
import { MapPinIcon } from "@heroicons/react/24/outline";
import React, { useEffect, useState } from "react";
import SmartDatesSelector from "./SmartDatesSelector";
import { periodAndLocationSchema } from "@/app/components/home/searchFormStepper/searchKeepers/validationSchema";
import ErrorLabel from "@/app/components/ErrorLabel";
import { determineServiceType } from "@/utils/app/search/search";
import Item from "@/app/components/Item";

export default function PeriodAndLocation() {
  const { searchKeeperState, setSearchKeeperState, currentPath } =
    useSearchForm();
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  // Función para validar y actualizar el estado
  const validateAndSetState = (updatedState: typeof searchKeeperState) => {
    const result = periodAndLocationSchema.safeParse(updatedState);
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
    } else {
      setErrors({});
    }
    setSearchKeeperState(updatedState);
  };

  return (
    <Col gap="sm">
      {/* Campo de ubicación */}
      <Col gap="xs">
        <Places
          onChange={(location) => {
            validateAndSetState({
              ...searchKeeperState,
              location,
            });
          }}
          value={searchKeeperState.location}
          noDescription
          placeholder={
            <div className="flex gap-2 items-center text-sm">
              <MapPinIcon className="w-4 h-4 text-grey-400" />
              <span className="font-regular text-grey-400">Ubicación</span>
            </div>
          }
          useCurrentLocation
        />
        <ErrorLabel
          errorMessage={errors.location?.[0] || ""}
          showErrorMessage={!!errors.location?.length}
        />
      </Col>

      {/* Campo de tipo de servicio */}

      {searchKeeperState.petService !== SERVICES["paseos"] && (
        <Col gap="xs">
          <RadioButtonsGroup
            name={"locationService"}
            options={[
              {
                label: "En mi casa",
                value: "home",
              },
              {
                label: "En la casa del cuidador",
                value: "keeperHome",
              },
            ]}
            selectedValue={searchKeeperState.locationService}
            onChange={(value) => {
              validateAndSetState({
                ...searchKeeperState,
                locationService: value,
              });
            }}
          />
          <ErrorLabel
            errorMessage={errors.locationService?.[0] || ""}
            showErrorMessage={!!errors.locationService?.length}
          />
        </Col>
      )}

      {/* Selector de fechas */}
      <Col gap="xs">
        <SmartDatesSelector
          onChange={(dates, checkin, checkout, isMultipleDates) => {
            validateAndSetState({
              ...searchKeeperState,
              selectedDays: dates,
              checkin,
              checkout,
              isMultipleDates,
            });
          }}
          dates={searchKeeperState.selectedDays}
          checkin={searchKeeperState.checkin}
          checkout={searchKeeperState.checkout}
        />
        <ErrorLabel
          errorMessage={errors.selectedDays?.[0] || ""}
          showErrorMessage={!!errors.selectedDays?.length}
        />
      </Col>
      {currentPath === "publishSimpleOrder" &&
        (searchKeeperState.petService === SERVICES["paseos"] ||
          (!!searchKeeperState.locationService &&
            determineServiceType(searchKeeperState) === "visitas-en-casa")) && (
          <Col gap="xs">
            <Item label="¿Cuantas veces al día?">
              <RadioButtonsGroup
                name={"serviceExecutions"}
                options={[
                  {
                    label: "Una vez al día",
                    value: "1",
                  },
                  {
                    label: "Dos veces al día",
                    value: "2",
                  },
                  {
                    label: "Tres veces al día",
                    value: "3",
                  },
                ]}
                selectedValue={searchKeeperState.serviceExecutions}
                onChange={(value) => {
                  validateAndSetState({
                    ...searchKeeperState,
                    serviceExecutions: value,
                  });
                }}
              />
            </Item>
          </Col>
        )}
    </Col>
  );
}
