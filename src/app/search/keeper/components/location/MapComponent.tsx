import Map from "@/app/components/Map";
import { MapPinIcon } from "@heroicons/react/24/outline";
import React, { useState, useEffect } from "react";
import CardWrapper from "../CardWrapper";
import Skeleton from "../../../../components/Skeleton";

interface MapComponentProps {
  address?: string;
  lat?: number;
  lng?: number;
  description?: string;
  customMarkerIconUserProp?: {
    fillOpacity: number;
    scale: number;
  };
}

export default function MapComponent({
  address,
  lat,
  lng,
  description,
  customMarkerIconUserProp,
}: MapComponentProps) {
  return (
    <CardWrapper>
      {!lat || !lng ? (
        <Skeleton noDots count={4} />
      ) : (
        <>
          <div className="flex gap-2 items-center">
            <MapPinIcon className="w-6 h-6 text-primary-800" />
            <p className="text-grey-500 font-regular w-10/12">{address}</p>
          </div>
          <p className="text-sm font-regular text-grey-500">{description}</p>
          <Map
            defaultZoom={10}
            customMarkerIconUserProp={customMarkerIconUserProp}
            useUserLocation={false}
            location={{
              lat: lat!,
              lng: lng!,
            }}
          />
        </>
      )}
    </CardWrapper>
  );
}
