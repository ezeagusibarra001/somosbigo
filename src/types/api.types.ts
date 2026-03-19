import { Locale } from "@/constants/Global";
import { LocationType } from "./global.types";
import { Pet } from "./pets.types";

export interface ApiPet {
  id: string;
  birthday: Date;
  breed?: string | null;
  image: string;
  name: string;
  sex: "MALE" | "FEMALE";
  userId?: string | null;
  petSizeId: string;
  petTypeId: string;
  phone?: string | null;
  province?: string | null;
  locality?: string | null;
  food?: string | null;
  relationWithOtherPeople?: string | null;
  relationWithOtherPets?: string | null;
  isNeutered?: boolean | null;
  medication?: string | null;
  additionalInfo?: string | null;
  createdAt: Date;
  updatedAt: Date;
  qr?: Qr;
  petSize?: PetSize;
  petType?: PetType;
  user?: ApiUser;
}

export interface RolOfUser {
  roleId: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Role {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Calendar {
  id: string;
  date: Date;
  qtyPets: number;
  keeperId?: string;
  keeper?: Keeper;
  createdAt: Date;
  updatedAt: Date;
}

export interface Discount {
  id: string;
  code: string;
  name: string;
  discount: number;
  isOneShot: boolean;
  orders?: Order[];
  createdAt: Date;
  updatedAt: Date;
}

export type NotificationKey = "notification-email" | "notification-whatsapp";
interface Setting {
  userId: string;
  key: NotificationKey;
  value: string;
}

export interface ApiUser {
  id: string;
  email: string;
  sex?: "MALE" | "FEMALE";
  phone?: string;
  birthday?: Date;
  displayName?: string;
  firstName?: string;
  lastName?: string;
  photoUrl?: string;
  wannaBeKeeper: boolean;
  roles?: Role[];
  keeper?: Keeper;
  locations: ApiLocation[];
  orders?: Order[];
  pets?: ApiPet[];
  createdAt: Date;
  updatedAt: Date;
  status: "offline" | "online";
  lastSeenAt: Date;
  verifiedPhone: boolean;
  settings?: Setting[];
  country?: Locale;
}

export interface ApiLocation {
  id: string;
  address: string;
  lat: number;
  lng: number;
  province: string;
  locality: string;
  userId: string;
  functionUnit?: string;
  locationDescription?: string;
  locationType?: LocationType;
  postalCode: string;
  isKeeperLocation: boolean;
  user?: ApiUser;
  createdAt: Date;
  updatedAt: Date;
}

export interface Qr {
  id: string;
  petId?: string | null;
  qrId: string;
  createdAt: Date;
  updatedAt: Date;
  pet: ApiPet;
}

export interface PetType {
  id: string;
  name: string;
  createdAt: Date;
  deletedAt: Date;
  updatedAt: Date;
  PetTypeOfServices: PetTypeOfServices;
}

export interface PetSize {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  KeeperToPetSize: KeeperToPetSize;
}

export interface KeeperPhotos {
  id: string;
  image: string;
  keeperId?: string;
  keeper?: Keeper;
  createdAt: Date;
  updatedAt: Date;
}
export interface KeeperToPetSize {
  petSizeId: string;
  keeperId: string;
  keeper?: Keeper;
  petSize?: PetSize;
}
export interface PetTypeOfServices {
  createdAt: Date;
  deletedAt: Date;
  keeperId: string;
  petServiceId: string;
  petTypeId: string;
  updatedAt: Date;
}
export interface ServicesOfKeepers {
  petServiceId: string;
  keeperId: string;
  quantityPets?: number | null;
  distanceToTravel?: number | null;
  maxPetSize?: string;
  petSizes?: PetSize[];
  price?: number | null;
  createdAt: Date;
  updatedAt: Date;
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
  petSizes?: PetSize[];
  petTypes?: PetType[];
  calendars?: Calendar[];
  keeperPhotos?: KeeperPhotos[];
  orders?: Order[];
  createdAt: Date;
  updatedAt: Date;
  tag: string;
}

export interface FormOrder {
  id: string;
  orderId: string;
  address: string;
  lat: number;
  lng: number;
  name: string;
  phone: string;
  emergencyPhone?: string;
  petOrders?: PetOrder[];
  selectedDays?: SelectedDay[];
  order?: Order;
  createdAt: Date;
  updatedAt: Date;
}

export interface SelectedDay {
  id: string;
  date: Date;
  formOrderId?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface PetOrder {
  id: string;
  age: number;
  formOrderId: string;
  petSizeId: string;
  petTypeId: string;
  breed?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  status: string;
  userId: string;
  petServiceId: string;
  discountId?: string;
  isFree: boolean;
  paidPrice: number;
  realPrice: number;
  keeperId: string;
  nroOrden: number;
  keeper: Keeper;
  petService?: PetService;
  user?: ApiUser;
  formOrder?: FormOrder;
  pets?: Pet[];
  opinions?: Opinion;
  discount?: Discount;
  createdAt: Date;
  updatedAt: Date;
}

export interface Opinion {
  id: string;
  stars: number;
  opinion: string;
  name: string;
  orderId: string;
  order?: Order;
  createdAt: Date;
  updatedAt: Date;
}

export interface PetService {
  createdAt: Date;
  deletedAt: Date;
  id: string;
  name: string;
  updatedAt: Date;
}

export interface PetServiceData {
  createdAt: Date;
  deletedAt: Date;
  distanceToTravel?: number;
  keeperId?: string;
  maxPetSize?: string;
  petService: PetService;
  petServiceId: string;
  petTypes: PetType[];
  price?: string;
  quantityPets?: number;
  updatedAt: Date;
  workSchedules: any[];
}

export interface UpdateKeeperDto {
  frontDniImage?: string;
  backDniImage?: string;
  cbu?: string;
  image?: string;
  takesMultipleClients?: boolean;
  isFoodFree?: boolean;
  dni?: string;
  hasKids?: boolean;
  hasPet?: boolean;
  aboutMe?: string;
  aboutService?: string;
  cardholder?: string;
  hasConversion?: boolean;
  distanceToTravel?: number;
}

export interface UpdateUserDto {
  email?: string;
  sex?: string;
  displayName?: string;
  photoUrl?: string;
  wannaBeKeeper?: boolean;
  phone?: string;
  birthday?: Date;
}

export interface CreatePetServiceDto {
  petServiceId: string;
  price?: number;
  quantityPets?: number;
}
