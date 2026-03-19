import { classNames } from "@/utils/app/className";
import React, { useEffect, useState } from "react";
import ServiceItem from "./ServiceItem";
import { PetServiceData } from "@/types/keeper.types";
import Skeleton from "@/app/components/Skeleton";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface ServiceSelector {
  label?: string;
  targetService?: PetServiceData;
  services?: PetServiceData[];
  onServiceChange?: (s: PetServiceData) => void;
  disabled?: boolean;
}
export default function ServiceSelector({
  label = "Elige el tipo de servicio",
  targetService,
  services = [],
  onServiceChange = () => {},
  disabled = false,
}: ServiceSelector) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (!targetService) {
    return <Skeleton count={2} />;
  }

  const handleServiceChange = (service: PetServiceData) => {
    onServiceChange(service);
    setOpen(false);

    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set("sid", service.petServiceId);
    router.push(`${pathname}?${newSearchParams.toString()}`);
  };

  return (
    <div>
      <h3 className="font-regular text-black pb-2">{label}</h3>
      <div className="flex flex-col border rounded-lg">
        <ServiceItem
          service={targetService}
          open={disabled ? undefined : open}
          onClick={() => !disabled && setOpen(!open)}
        />
        <div
          className={classNames(
            "transition-max-height ease-in-out overflow-hidden",
            open
              ? "max-h-screen opacity-100 duration-700"
              : "max-h-0 opacity-0 duration-300"
          )}
        >
          {services
            ?.filter((s) => s.petServiceId !== targetService.petServiceId)
            .sort((a, b) => a.petServiceId.localeCompare(b.petServiceId))
            .map((s) => (
              <ServiceItem
                key={s.petServiceId}
                service={s}
                onClick={() => handleServiceChange(s)} // Llama a la función modificada
              />
            ))}
        </div>
      </div>
    </div>
  );
}
