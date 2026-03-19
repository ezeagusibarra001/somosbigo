import Col from "@/app/components/Col";
import { LocationType } from "@/types/global.types";
import { locationTypeComponent } from "@/utils/app/components/locationType";
import { MapPinIcon } from "@heroicons/react/20/solid";
import React from "react";

interface Location {
  locationType: LocationType;
  address: string;
}

export default function Location({ locationType, address }: Location) {
  return (
    <div className="border-t border-gray-200 pt-4">
      <h3 className="font-regular text-black pb-2">
        Tipo de alojamiento y ubicación:
      </h3>
      <Col gap="xs">
        <div className="flex gap-2">
          <MapPinIcon className="w-6 h-6 text-primary-800" />
          <div className="text-grey-500 text-base font-regular w-4/5">
            {address}
          </div>
        </div>
        <div className="flex gap-2 items-center">
          {locationTypeComponent(locationType)}
        </div>
      </Col>
    </div>
  );
}
