import Description from "@/app/components/Description";
import Map from "@/app/components/Map";
import { useApp } from "@/context/AppContext";
import { MapPinIcon } from "@heroicons/react/24/outline";
import React from "react";

interface MapTab {
  distance: number | null;
}

export default function MapTab({ distance }: MapTab) {
  const { selectedKeeper } = useApp();
  return (
    <div className="flex flex-col gap-2">
      <div className="border-b pb-2 border-grey-200">
        <Description
          text={
            selectedKeeper?.user.locations[0].locationDescription || "No tiene"
          }
        />
      </div>
      <div className="flex justify-end">
        <div className="flex gap-2">
          <div className="flex flex-col items-end">
            {/* <p className="text-sm text-primary-800 font-normal">
              {selectedKeeper?.user.locations[0]?.address}
            </p> */}
            <p className="text-sm text-primary-800 font-normal">
              A {distance?.toFixed(2)} km de tu ubicación
            </p>
          </div>
          <MapPinIcon className="text-primary-800 w-8 h-8" />
        </div>
      </div>
      <Map
        useUserLocation={false}
        location={{
          lat: +(selectedKeeper?.user.locations[0]?.lat as number),
          lng: +(selectedKeeper?.user.locations[0]?.lng as number),
        }}
        markerLocationType="default"
      />
    </div>
  );
}
