import { useSearch } from "@/app/search/context/SearchContext";
import IconWrapper from "@/app/search/keeper/components/schedules/IconWrapper";
import { servicesMap } from "@/constants/Cuidadores";
import { SERVICES_ID } from "@/constants/Services";
import { ServicesNames } from "@/types/global.types";
import { IconName } from "@/types/icon.types";
import { getActivity } from "@/utils/app/keepers/host";
import { formatCurrency } from "@/utils/app/money";
import React from "react";

interface Receipt {
  petServiceId: keyof typeof servicesMap;
}

export default function Receipt({ petServiceId }: Receipt) {
  const serviceInfo = servicesMap[petServiceId];
  const {
    qtyOfServices,
    realPrice,
    price,
    selectedPets,
    paidPrice,
    discount,
    serviceCharge,
  } = useSearch();

  return (
    <div className="border-t border-gray-200 pt-4">
      <h3 className="font-regular text-black pb-2">Precio:</h3>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-end">
          <div className="flex gap-2">
            <IconWrapper iconName={serviceInfo.icon as IconName} />
            <div className="text-grey-500">
              <p className="text-base font-regular">Precio por noche:</p>
              <p className="font-light">
                {formatCurrency(price)} x {qtyOfServices}{" "}
                {getActivity(
                  SERVICES_ID[
                    petServiceId as keyof typeof SERVICES_ID
                  ] as ServicesNames
                )}{" "}
                x {selectedPets.length} mascotas
              </p>
            </div>
          </div>
          <p className="text-grey-500 font-regular">
            {formatCurrency(realPrice)}
          </p>
        </div>
        {!!realPrice && !!paidPrice && !!discount && (
          <div className="flex justify-between items-end">
            <div className="flex gap-2">
              <div className="w-6 h-6"></div>
              <div className="text-grey-500">
                <p className="text-base font-light">Descuento:</p>
              </div>
            </div>
            <p className="text-grey-400 font-regular">
              {formatCurrency(paidPrice - realPrice)}
            </p>
          </div>
        )}
        <div className="flex justify-between items-end">
          <div className="flex gap-2">
            <div className="w-6 h-6"></div>
            <div className="text-grey-500">
              <p className="text-base font-regular">Tarifa de servicio:</p>
            </div>
          </div>
          <p className="text-grey-500 font-regular">
            {formatCurrency(serviceCharge)}
          </p>
        </div>
        <div className="flex justify-between items-end font-bold">
          <div className="flex gap-2">
            <div className="w-6 h-6"></div>
            <div className="text-grey-500">
              <p className="text-base">Total:</p>
            </div>
          </div>
          <p className="text-grey-500">
            {formatCurrency(paidPrice + serviceCharge)}
          </p>
        </div>
      </div>
    </div>
  );
}
