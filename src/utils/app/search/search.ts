import { SERVICES } from "@/constants/Services";
import { SearchKeeperState } from "@/types/searchStepper.types";

type ServiceMapping = {
  [key: string]: (state: SearchKeeperState) => string | null;
};

const serviceMappings: ServiceMapping = {
  [SERVICES["paseos"]]: () => "paseos",
  [SERVICES["alojamiento"]]: (state) => {
    const { locationService, isMultipleDates } = state;

    if (locationService === "home") {
      return "visitas-en-casa";
    }

    if (locationService === "keeperHome") {
      return isMultipleDates ? "guarderia-de-dia" : "alojamiento";
    }

    return null;
  },
};

export function determineServiceType(state: SearchKeeperState): string {
  const { petService } = state;

  const resolver = serviceMappings[petService];

  if (!resolver) {
    throw new Error("No se pudo determinar el tipo de servicio.");
  }

  const result = resolver(state);

  if (!result) {
    throw new Error("No se pudo determinar el tipo de servicio.");
  }

  return result;
}
