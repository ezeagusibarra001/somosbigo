import { Option } from "@/types/global.types";
import { getContext } from "./contextMap";
import { Locale } from "@/constants/Global";

export const getProvincias = (locale: Locale): Option[] => {
  const context = getContext(locale);
  return context.getProvincias();
};

export const getPartidos = (
  locale: Locale,
  provincia?: string | null
): Option[] => {
  if (!provincia) return [];

  const context = getContext(locale);
  return context.getPartidos(provincia);
};
