import React from "react";
import { PetServiceData } from "@/types/keeper.types";
import { servicesMap } from "@/constants/Cuidadores";
import { IconName } from "@/types/icon.types";
import IconWrapper from "./IconWrapper";

interface ServiceDetailsProps {
  service: PetServiceData;
}

export default function ServiceDetails({ service }: ServiceDetailsProps) {
  const serviceInfo =
    servicesMap[service.petServiceId as keyof typeof servicesMap];

  return (
    <div className="flex gap-2 items-center">
      <IconWrapper iconName={serviceInfo.icon as IconName} />
      <div className="w-4/5 sm:w-full">
        <h5 className="font-bold text-primary-800">{serviceInfo.title}</h5>
        <p className="text-gray-500 text-sm font-light">
          {serviceInfo.description}
        </p>
      </div>
    </div>
  );
}
