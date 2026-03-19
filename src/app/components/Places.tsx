import { useState, useEffect } from "react";
import { Libraries, useLoadScript } from "@react-google-maps/api";
import { LocationObject } from "@/types/global.types";
import PlacesAutocomplete from "./places/PlacesAutocomplete";

const libraries: Libraries = ["places"];
interface PlacesProps {
  onChange: (location: LocationObject | null) => void;
  value: LocationObject | null;
  noDescription?: boolean;
  label?: string;
  placeholder?: React.ReactNode;
  useCurrentLocation?: boolean;
}

export default function Places({
  onChange,
  value,
  noDescription = false,
  label,
  placeholder,
  useCurrentLocation = false,
}: PlacesProps) {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    libraries,
  });

  const [selectedLocation, setSelectedLocation] =
    useState<LocationObject | null>(value);

  useEffect(() => {
    onChange(selectedLocation);
  }, [selectedLocation]);

  if (!isLoaded)
    return (
      <div className="w-full space-y-3">
        <div className="bg-background-stroke h-10 w-full rounded-md animate-pulse"></div>
        {!noDescription && (
          <div className="space-y-2 mt-2">
            <div className="bg-background-stroke h-4 w-3/4 rounded-md animate-pulse"></div>
            <div className="bg-background-stroke h-4 w-2/4 rounded-md animate-pulse"></div>
          </div>
        )}
        {useCurrentLocation && (
          <div className="flex items-center mt-2">
            <div className="bg-background-stroke h-5 w-5 rounded-md animate-pulse"></div>
            <div className="bg-background-stroke h-4 w-3/4 ml-2 rounded-md animate-pulse"></div>
          </div>
        )}
      </div>
    );

  return (
    <PlacesAutocomplete
      onLocationSelect={setSelectedLocation}
      initialValue={value}
      noDescription={noDescription}
      label={label}
      placeholder={placeholder}
    />
  );
}
