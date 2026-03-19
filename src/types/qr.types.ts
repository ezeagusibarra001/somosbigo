import { Pet } from "./pets.types";

export interface Brand {
  id: string;
  name: string;
  logo: string;
  url: string;
  primaryColor: string;
  secondaryColor: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface QR {
  id: string;
  petId?: string | null;
  qrId: string;
  createdAt: Date;
  updatedAt: Date;
  pet: Pet | null;
  brand: Brand | null;
  brandId: string | null;
}
