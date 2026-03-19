import { LocationObject } from "./global.types";

export interface SearchForm {
  address: LocationObject | null;
  selectedDays: string[];
  checkin: string;
  checkout: string;
  name?: string;
  emergencyPhone?: string;
  phone?: string;
  hourin?: string;
  hourout?: string;
  howMany: string;
  maxPetSize?: string;
}

export type PetType = "Gato" | "Perro" | "Ambos";

export type PetService =
  | "alojamiento"
  | "visitas-en-casa"
  | "guarderia-de-dia"
  | "paseos";
