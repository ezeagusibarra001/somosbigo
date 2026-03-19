import { ApiUser } from "./api.types";
import { QR } from "./qr.types";

// Interfaces for PetSize, PetType, and QRS
export interface PetSize {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PetType {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export type PetSex = "MALE" | "FEMALE";

export interface PetInProgress {
  additionalInfo?: string | null;
  birthday?: string;
  breed?: string | null;
  food?: string | null;
  image?: string | File;
  isNeutered?: boolean | null;
  locality?: string | null;
  medication?: string | null;
  name?: string;
  petSizeId?: string;
  petTypeId?: string;
  phone?: string | number;
  province?: string | null;
  relationWithOtherPeople?: string | null;
  relationWithOtherPets?: string | null;
  sex?: PetSex;
}

export interface Pet extends PetInProgress {
  createdAt: Date;
  id: string;
  petSize: PetSize;
  petType: PetType;
  qr: QR | null;
  updatedAt: Date;
  userId: string;
  user?: ApiUser;
  image: string;
  name: string;
}

export interface HandleChange {
  key: string;
  value?: string | File | boolean | null;
}

export interface PetTypeSearchForm {
  id: string;
  qty: number;
  size?: string;
}
