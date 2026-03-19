import { LocationObject } from "@/types/global.types";
import React, { Dispatch, SetStateAction, useEffect } from "react";
import SearchInput from "./SearchInput";
import SuggestionsList from "./SuggestionsList";
import Description from "../Description";
import usePlacesAutocomplete, {
  getGeocode,
  getLatLng,
} from "use-places-autocomplete";
import { Combobox } from "@reach/combobox";
import Checkbox from "../Checkbox";

interface PlacesAutocompleteProps {
  onLocationSelect: Dispatch<SetStateAction<LocationObject | null>>;
  initialValue: LocationObject | null;
  noDescription?: boolean;
  label?: string;
  placeholder?: React.ReactNode;
}

export default function PlacesAutocomplete({
  onLocationSelect,
  initialValue,
  noDescription,
  label,
  placeholder,
}: PlacesAutocompleteProps) {
  const {
    ready,
    value: inputValue,
    setValue: setInputValue,
    suggestions: { status, data },
    clearSuggestions,
  } = usePlacesAutocomplete();

  useEffect(() => {
    if (initialValue?.address) {
      setInputValue(initialValue.address, false);
    }
  }, [initialValue]);

  const handleSelect = async (address: string) => {
    setInputValue(address, false);
    clearSuggestions();

    const geocodeResults = await getGeocode({ address });
    const { lat, lng } = await getLatLng(geocodeResults[0]);
    onLocationSelect({
      address,
      location: { lat, lng },
      address_components: geocodeResults[0].address_components,
    });
  };

  const handleUseCurrentLocation = (checked: boolean) => {
    if (checked) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            const results = await getGeocode({
              location: { lat: latitude, lng: longitude },
            });
            const address = results[0].formatted_address;
            setInputValue(address, false);
            onLocationSelect({
              address,
              location: { lat: latitude, lng: longitude },
              address_components: results[0].address_components,
            });
          },
          (error) => {
            console.error("Error getting location", error);
          }
        );
      } else {
        console.error("Geolocation is not supported by this browser.");
      }
    } else {
      setInputValue("", false);
      onLocationSelect(null);
      clearSuggestions();
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <Combobox onSelect={handleSelect}>
        {label && <p className="pb-2 font-regular">{label}</p>}
        <SearchInput
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={!ready}
          placeholder={placeholder}
        />
        <SuggestionsList status={status} data={data} />
        {!noDescription && <Description />}
      </Combobox>
      <Checkbox
        data-testid="use-current-location"
        label={"Utilizar ubicación actual"}
        onChange={handleUseCurrentLocation}
      />
    </div>
  );
}
