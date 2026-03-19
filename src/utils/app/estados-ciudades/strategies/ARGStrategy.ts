import provinciasAR from "@/data/ARGProvincias.json";
import partidosAR from "@/data/ARGPartidos.json";
import { Option } from "@/types/global.types";

export const ARGStrategy = {
  getProvincias: (): Option[] => {
    return provinciasAR.provincias
      .map((provincia) => ({
        label: provincia.nombre,
        value: provincia.nombre,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  },

  getPartidos: (provincia: string): Option[] => {
    return partidosAR.departamentos
      .filter((partido) => partido.provincia.nombre === provincia)
      .map((partido) => ({
        label: partido.nombre,
        value: partido.nombre,
      }));
  },
};
