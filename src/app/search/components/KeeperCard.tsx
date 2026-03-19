import { Location } from "@/types/global.types";
import React, { useMemo } from "react";
import { calculateDistance } from "@/utils/app/location";
import Price from "./Price";
import { PetService } from "@/types/services.types";
import Avatar from "@/app/components/Avatar";
import { Keeper } from "@/types/keeper.types";
import { SERVICES } from "@/constants/Services";

interface KeeperCardProps {
  cuidador: Keeper;
  userLocation: Location | undefined;
  onClick: (cuidador: Keeper) => void;
  type: PetService;
}

export default function KeeperCard({
  cuidador,
  userLocation,
  onClick,
  type,
}: KeeperCardProps) {
  const distance = useMemo(() => {
    if (userLocation && cuidador.user.locations[0]) {
      return calculateDistance(
        {
          lat: +cuidador.user.locations[0].lat as number,
          lng: +cuidador.user.locations[0].lng as number,
        },
        userLocation
      );
    } else {
      return null;
    }
  }, [cuidador, userLocation]);

  return (
    <div
      data-testid={`keeper-card-${cuidador.id}`}
      onClick={() => onClick(cuidador)}
      className="cursor-pointer max-w-[calc(100%-4rem)] h-40 bg-white ml-auto relative rounded-lg pl-16 py-4 pr-4 my-4"
    >
      <div className="absolute -left-14 top-6 w-28 h-28">
        <Avatar image={cuidador.image as string} />
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between border-b pb-1 border-background">
          {type !== "visitas-en-casa" && type !== "paseos" && (
            <div className="flex gap-2 items-center">
              {/* {locationTypeComponent(cuidador.locationType)} */}
            </div>
          )}
          <Price
            price={
              cuidador.services.find((s) => s.petServiceId === SERVICES[type])
                ?.price
            }
            label={
              type === "alojamiento" || type == "guarderia-de-dia"
                ? "Por noche"
                : type === "paseos"
                  ? "Por Paseo"
                  : "Por visita"
            }
          />
        </div>
        <div className="flex justify-between gap-2 items-center">
          <div className="flex flex-col">
            <p className="text-xl text-primary-800">
              {cuidador.user.displayName}
            </p>
            <p className="text-xs text-primary-800">
              A <strong>{distance?.toFixed(2)}km</strong> de distancia
            </p>
            <p className="text-xs text-primary-800">
              {cuidador.user.locations[0].province},{" "}
              {cuidador.user.locations[0].locality}
            </p>
          </div>
          <div className="flex flex-col">
            {/* <div className="flex gap-2 justify-end">
              <HandThumbUpIcon className="w-6 text-primary-500" />
              <span className="text-primary-500 text-xl">{cuidador.likes}</span>
            </div> */}
            <p className="text-xs text-primary-800 font-light">
              {/* {cuidador.opinions?.length} opiniones */}
            </p>
          </div>
        </div>
      </div>
      {/* <div className="absolute right-4 bottom-2 ">
        <ShareAndLike />
      </div> */}
    </div>
  );
}
