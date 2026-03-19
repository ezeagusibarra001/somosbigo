import { ServicesNames, Status } from "@/types/global.types";

export const getStatus = (status: Status) => {
  if (status === "approved") {
    return <p style={{ color: "#077E8C" }}>Aprobado</p>;
  }
  if (status === "pending") {
    return <p style={{ color: "#F7CB73" }}>Pendiente</p>;
  }
  if (status === "declined") {
    return <p style={{ color: "#F29339" }}>Rechazado</p>;
  }
  if (status === "end") {
    return <p style={{ color: "#808080" }}>Finalizado</p>;
  }
  if (status === "cancelled") {
    return <p style={{ color: "#000000" }}>Cancelado</p>;
  }
  if (status === "interview") {
    return <p style={{ color: "#fc03a1" }}>Entrevista</p>;
  }
  return <p style={{ color: "#D9512C" }}>Error</p>;
};

export const getService = (service: ServicesNames) => {
  if (service === "alojamiento") return "Alojamiento";
  if (service === "guarderia-de-dia") return "Guardería de día";
  if (service === "paseos") return "Paseos";
  if (service === "visitas-en-casa") return "Cuidado a domicilio";
};
