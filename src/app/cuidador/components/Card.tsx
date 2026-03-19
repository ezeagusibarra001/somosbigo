import React from "react";

import { servicesMap } from "@/constants/Cuidadores";
import Icon from "@/app/components/Icon";
import { IconName } from "@/types/icon.types";
import { PetService } from "@/types/services.types";

interface CardProps {
  onClick: (type: string) => void;
  type: PetService;
  isActive?: boolean;
}

const typeToUUIDMap = {
  alojamiento: "8d449435-ab5d-470d-bcd0-b9b9bde9418f",
  "visitas-en-casa": "1402682d-73d8-4c88-af7b-e15903c0679b",
  "guarderia-de-dia": "efa184fa-cb98-4009-8ada-83c678224ffd",
  paseos: "803083d9-d5b8-4479-999f-18b608d78db4",
};

export default function Card({ onClick, type, isActive = false }: CardProps) {
  // Type assertion to inform TypeScript about the structure of servicesMap
  const uuid = typeToUUIDMap[type];
  const service = servicesMap[uuid as keyof typeof servicesMap];

  return (
    <div
      onClick={() => onClick(type)}
      className={`shadow-md h-32 flex flex-col gap-2 justify-center w-full p-4 border-primary-500 cursor-pointer ${
        isActive ? "border-2 bg-primary-500/5" : ""
      }`}
    >
      <div className="flex gap-4 items-center">
        <div className="w-10">
          <Icon name={service.icon as IconName} />
        </div>
        <p className="text-xl font-bold text-primary-800">{service.title}</p>
      </div>
      <p className="text-sm">{service.description}</p>
    </div>
  );
}
