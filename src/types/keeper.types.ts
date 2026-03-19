import { ApiUser, Calendar, KeeperPhotos, Order } from "./api.types";
import { LocationType } from "./global.types";

export type KEEPER_STEPS =
  | "about-you"
  | "services"
  | "schedules"
  | "accommodation"
  | "payment-details";

// STEP 1
export interface KeeperPhoto {
  id: string;
  image: string | File;
}
export interface AboutYou {
  firstName: string;
  lastName: string;
  image: string | File;
  sex: "MALE" | "FEMALE";
  phoneNumber: string;
  dni: string;
  birthday: string; // Using ISO string format
  address: string;
  postalCode: string;
  lat: string;
  lng: string;
  province?: string;
  locality?: string;
  keeperPhotos: KeeperPhoto[];
  aboutMe: string;
  aboutService: string;
  countryCode?: string | null;
}

//STEP 2
export interface PetType {
  id: string;
  name: string;
}
export interface PetServiceData {
  petServiceId: string;
  maxPetSize: string;
  price: string;
  distanceToTravel: number;
  quantityPets: number;
  petTypes: PetType[];
}

//STEP 4
export interface PaymentDetails {
  backDniImage: string | File;
  frontDniImage: string | File;
  cbu: string;
  cardholder: string;
  alias: string;
  bankCode?: string | null;
  bankAccountType?: number | null;
}

// STEP 3 BIS

export interface Accommodation {
  hasKids: boolean;
  hasPet: boolean;
  locationType: LocationType;
  locationDescription: string;
  accommodationPhotos: KeeperPhoto[];
}

export interface Keeper {
  id: string;
  userId: string;
  isVisible: boolean;
  frontDniImage?: string;
  backDniImage?: string;
  cbu?: string;
  alias?: string;
  image?: string;
  takesMultipleClients: boolean;
  isFoodFree: boolean;
  dni?: string;
  hasKids: boolean;
  hasPet: boolean;
  aboutMe?: string;
  aboutService?: string;
  cardholder?: string;
  hasConversion: boolean;
  distanceToTravel?: number;
  isArchived: boolean;
  mpLinkedAt?: Date | null;
  hasMercadoPagoLinked?: boolean;
  user: ApiUser;
  services: PetServiceData[];
  calendars?: Calendar[];
  keeperPhotos?: KeeperPhotos[];
  orders?: Order[];
  createdAt: Date;
  updatedAt: Date;
  accommodationPhotos?: KeeperPhoto[];
  firstName: string;
  lastName: string;
  percentageOfCompletion: number;
  withdrawableBalance: number;
  accumulatedBalance: number;
}

//KEEPER PROFILE

export interface Review {
  id: string;
  stars: number;
  opinion: string;
  name: string;
  orderId: string;
  createdAt: string; // ISO 8601 date string
  updatedAt: string; // ISO 8601 date string
  deletedAt: string | null; // ISO 8601 date string or null
  order: Order;
}

export interface Pet {
  name: string;
  breed: string | null;
  image: string;
  petType: PetType;
  id: string;
}

interface Photo {
  image: string;
}

export interface KeeperProfile {
  firstName: string;
  lastName: string;
  image: string;
  lat: string;
  lng: string;
  address: string;
  province: string;
  locality: string;
  locationDescription: string;
  locationType: LocationType;
  pets: Pet[];
  aboutMe: string;
  hasPet: boolean;
  hasKids: boolean;
  services: PetServiceData[];
  countOfServicesProvided: number;
  averageStars: number;
  distance: number | null;
  keeperPhotos: Photo[];
  accommodationPhotos: Photo[];
}

// TRANSACTION

export interface Transaction {
  id: string;
  orderId: string;
  userId: string;
  payinMethod: "transfer" | "card" | "mercadopago" | "swap";
  type: "income" | "swap" | "withdrawal" | "refund" | "expired";
  status: "in-process" | "done" | "rejected";
  amount: number;
  createdAt: string;
  updatedAt: string;
  order?: Order;
}
