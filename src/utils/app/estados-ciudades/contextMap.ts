import { Locale } from "@/constants/Global";
import { ARGStrategy } from "./strategies/ARGStrategy";
import { Option } from "@/types/global.types";
import { MEXStrategy } from "./strategies/MEXStrategy";

interface LocationStrategy {
  getProvincias: () => Option[];
  getPartidos: (provincia: string) => Option[];
}

const CONTEXT_MAP: Record<Locale, LocationStrategy> = {
  ar: ARGStrategy,
  mx: MEXStrategy,
};

export const getContext = (locale: Locale) => {
  const context = CONTEXT_MAP[locale];
  if (!context) throw new Error(`No strategy found for locale: ${locale}`);
  return context;
};
