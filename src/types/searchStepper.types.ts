import { LocationObject } from "./global.types";
import { Pet, PetTypeSearchForm } from "./pets.types";

type StepConfig = {
  title: string;
  component: React.ReactNode; // Componente a mostrar en este paso
  next: string;
  hasNextButton?: string;
  canPass?: () => boolean;
};

export type PathConfig = {
  steps: StepConfig[];
};

export type StartConfig = {
  title: string;
  options: { title: string; subtitle: string; next: string }[];
};

export type StepperConfig = {
  start: StartConfig;
  [key: string]: PathConfig | StartConfig;
};

// SEARCH KEEPER

export interface SearchKeeperState {
  petService: string;
  locationService: string;
  selectedDays: string[];
  checkin: string;
  checkout: string;
  location: LocationObject | null;

  isMultipleDates: boolean; // HELPER

  selectedPets: PetTypeSearchForm[]; // SearchKeeper ONLY

  pets: Pet[]; // SimpleOrder ONLY
  message: string; // SimpleOrder ONLY
  budget: number[]; // SimpleOrder ONLY
  serviceExecutions: string; // SimpleOrder ONLY
  name: string; // SimpleOrder ONLY
  phone: string; // SimpleOrder ONLY
}
