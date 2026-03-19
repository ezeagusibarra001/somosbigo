import { Locale } from "./Global";

export const servicesMap = {
  "8d449435-ab5d-470d-bcd0-b9b9bde9418f": {
    title: "Alojamiento",
    icon: "cucha",
    description:
      "La mascota permanecerá días y noches en el hogar del cuidador.",
  },
  "1402682d-73d8-4c88-af7b-e15903c0679b": {
    title: "Cuidado a domicilio",
    icon: "aDomicilio",
    description:
      "El cuidador realizará visitas al domicilio de la mascota. El precio es por hora y se pueden agendar hasta 3 visitas al día.",
  },
  "efa184fa-cb98-4009-8ada-83c678224ffd": {
    title: "Guardería de día",
    icon: "sunDog",
    description:
      "La mascota será cuidada en el hogar del cuidador durante el día.",
  },
  "803083d9-d5b8-4479-999f-18b608d78db4": {
    title: "Paseos",
    icon: "walkingDog",
    description:
      "El cuidador llevará a la mascota a pasear desde su domicilio.",
  },
};

export const ratingLabelsMap: any = {
  0: "Calificación",
  1: "Malo",
  2: "Regular",
  3: "Bueno",
  4: "Muy bueno",
  5: "Excelente",
};

export const minTarifasCuidadores: any = (locale: Locale) => {
  const PRICES_MAP = {
    ar: {
      alojamiento: 8500,
      "visitas-en-casa": 6000,
      "guarderia-de-dia": 8500,
      paseos: 3500,
    },
    mx: {
      alojamiento: 200,
      "visitas-en-casa": 120,
      "guarderia-de-dia": 120,
      paseos: 75,
    },
  };

  return {
    "8d449435-ab5d-470d-bcd0-b9b9bde9418f": PRICES_MAP[locale]["alojamiento"],
    "1402682d-73d8-4c88-af7b-e15903c0679b":
      PRICES_MAP[locale]["visitas-en-casa"],
    "efa184fa-cb98-4009-8ada-83c678224ffd":
      PRICES_MAP[locale]["guarderia-de-dia"],
    "803083d9-d5b8-4479-999f-18b608d78db4": PRICES_MAP[locale]["paseos"],
  };
};

export const maxTarifasCuidadores: any = {
  "8d449435-ab5d-470d-bcd0-b9b9bde9418f": 50000,
  "1402682d-73d8-4c88-af7b-e15903c0679b": 50000,
  "efa184fa-cb98-4009-8ada-83c678224ffd": 50000,
  "803083d9-d5b8-4479-999f-18b608d78db4": 50000,
};

export const daysMap = {
  0: "Lunes",
  1: "Martes",
  2: "Miercoles",
  3: "Jueves",
  4: "Viernes",
  5: "Sabado",
  6: "Domingo",
};
