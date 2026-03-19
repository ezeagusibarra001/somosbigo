import React, { useState, useEffect } from "react";
import CardWrapper from "../CardWrapper";
import Icon from "@/app/components/Icon";
import { PetServiceData } from "@/types/keeper.types";
import { formatCurrency } from "@/utils/app/money";
import { IconName } from "@/types/icon.types";
import Skeleton from "@/app/components/Skeleton";

interface TimeCol {
  services?: PetServiceData[];
}

export default function PricesCol({ services }: TimeCol) {
  const [loading, setLoading] = useState(true);

  const PRICES_COL_MAP = {
    "8d449435-ab5d-470d-bcd0-b9b9bde9418f": {
      title: "Alojamiento",
      icon: "cucha",
      description: "La mascota pasará días y noches en tu vivienda",
      frecuency: "p/ noche",
    },
    "1402682d-73d8-4c88-af7b-e15903c0679b": {
      title: "Cuidado a domicilio",
      icon: "aDomicilio",
      description:
        "El precio es por hora de visita. Podés agendar hasta 3 visitas por día. ",
      frecuency: "p/ visita",
    },
    "efa184fa-cb98-4009-8ada-83c678224ffd": {
      title: "Guardería de día",
      icon: "sunDog",
      description:
        "Las mascotas de tu cliente se quedan en tu casa durante del día",
      frecuency: "p/ jornada",
    },
    "803083d9-d5b8-4479-999f-18b608d78db4": {
      title: "Paseos",
      icon: "walkingDog",
      description:
        "Ve hacia el domicilio de la mascota y acompáñala en su paseo",
      frecuency: "p/ hora",
    },
  };

  return (
    <div className="bg-white rounded-lg md:border flex flex-col gap-2 border-background-stroke py-4">
      {!services ? (
        <Skeleton count={4} />
      ) : (
        services?.map((s) => (
          <div
            key={s.petServiceId}
            className="flex justify-between p-6 border-b border-background-stroke"
          >
            <div className="flex gap-3 w-4/5">
              <div className="w-8 h-8">
                <Icon
                  name={
                    PRICES_COL_MAP[
                      s.petServiceId as keyof typeof PRICES_COL_MAP
                    ].icon as IconName
                  }
                />
              </div>
              <div className="w-5/6">
                <h4 className="font-regular text-grey-500">
                  {
                    PRICES_COL_MAP[
                      s.petServiceId as keyof typeof PRICES_COL_MAP
                    ].title
                  }
                </h4>
                <p className="font-light text-gray-500 text-sm">
                  {
                    PRICES_COL_MAP[
                      s.petServiceId as keyof typeof PRICES_COL_MAP
                    ].description
                  }
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-grey-500 font-bold">
                {formatCurrency(parseInt(s.price))}
              </span>
              <p className="font-light text-black whitespace-nowrap">
                {
                  PRICES_COL_MAP[s.petServiceId as keyof typeof PRICES_COL_MAP]
                    .frecuency
                }
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
