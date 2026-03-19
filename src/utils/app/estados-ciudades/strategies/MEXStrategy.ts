import estadosMX from "@/data/MEXEstados.json";
import municipiosMX from "@/data/MEXMunicipios.json";
import { Option } from "@/types/global.types";

const normalizeStateName = (state: string): string => {
  const specialCases: Record<string, string> = {
    "CIUDAD DE MEXICO": "Ciudad de Mexico",
    "ESTADO DE MEXICO": "Estado de Mexico",
  };

  if (specialCases[state.toUpperCase()]) {
    return specialCases[state.toUpperCase()];
  }

  return state
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const MEXStrategy = {
  getProvincias: (): Option[] => {
    return estadosMX
      .map((estado) => ({
        label: estado.nombre,
        value: estado.nombre,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  },

  getPartidos: (estado: string): Option[] => {
    const normalizedState = normalizeStateName(estado);
    const municipios = (municipiosMX as Record<string, string[]>)[
      normalizedState
    ];

    if (!municipios) return [];

    return municipios
      .map((municipio) => ({
        label: municipio,
        value: municipio,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  },
};
