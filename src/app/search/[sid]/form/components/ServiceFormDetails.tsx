import { ServicesNames } from "@/types/global.types";
import React from "react";
import GuarderiaTime from "./GuarderiaTime";
import VisitasQty from "./VisitasQty";

export default function ServiceFormDetails({
  serviceKey,
}: {
  serviceKey: ServicesNames;
}) {
  const detailsMap = {
    alojamiento: <div></div>,
    paseos: <div></div>,
    "visitas-en-casa": <VisitasQty />,
    "guarderia-de-dia": <GuarderiaTime />,
  };
  return detailsMap[serviceKey];
}
