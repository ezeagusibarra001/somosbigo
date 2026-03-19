import React from "react";
import { PetServiceData } from "@/types/keeper.types";
import { classNames } from "@/utils/app/className";
import ChevronDownIcon from "@heroicons/react/24/outline/ChevronDownIcon";
import ServiceDetails from "./ServiceDetails";

interface ServiceItemProps {
  service: PetServiceData;
  open?: boolean;
  onClick: () => void;
}

export default function ServiceItem({
  service,
  open,
  onClick,
}: ServiceItemProps) {
  return (
    <div
      onClick={onClick}
      className={classNames(
        open ? "bg-primary-500/20 rounded-t-lg" : "rounded-lg",
        "w-full flex justify-between items-center p-4 cursor-pointer"
      )}
    >
      <ServiceDetails service={service} />
      {open !== undefined && (
        <ChevronDownIcon
          className={classNames(
            open ? "rotate-180" : "",
            "w-10 h-10 text-primary-800 transition-transform duration-500"
          )}
        />
      )}
    </div>
  );
}
