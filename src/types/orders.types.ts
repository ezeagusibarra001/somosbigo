import { Opinion, PetOrder } from "./api.types";
import { ServicesNames } from "./global.types";
import { Keeper } from "./keeper.types";
import { Pet } from "./pets.types";

interface PetService {
  id: string;
  name: ServicesNames;
  minimumPrice: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

interface IHour {
  id: string;
  time: string;
  selectedDayId: string;
  isCheckin: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface ISelectedDay {
  id: string;
  date: string;
  formOrderId: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  hours: IHour[];
}

interface IFormOrder {
  id: string;
  orderId: string;
  address: string;
  lat: string;
  lng: string;
  name: string;
  phone: string;
  emergencyPhone: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  selectedDays: ISelectedDay[];
  petOrders: PetOrder[]; // Asumo que no hay detalles de esta propiedad
}

interface User {
  id: string;
  email: string;
  sex: "FEMALE" | "MALE";
  phone: string;
  birthday: string;
  displayName: string;
  firstName: string;
  lastName: string;
  photoUrl: string;
  wannaBeKeeper: boolean;
  status: "online" | "offline";
  lastSeenAt: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export enum OrderStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
  DECLINED = "declined",
  CANCELLED = "cancelled",
  END = "end",
  IN_PROCESS = "in process",
  UN_PAID = "unpaid",
  REFUNDED = "refunded",
  INTERVIEW = "interview",
  EXPIRED = "expired",
  INACTIVE = "inactive",
  TOBEREFUNDED = "to be refunded",
}

export interface Order {
  id: string;
  status: OrderStatus;
  userId: string;
  petServiceId: string;
  discountId: string;
  chatId: string;
  isFree: boolean;
  paidPrice: string;
  realPrice: string;
  keeperId: string;
  nroOrden: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  formOrder: IFormOrder;
  user: User;
  keeper: Keeper;
  pets: Pet[];
  petService: PetService;
  chat?: {
    unreadMessagesCount: number;
  };
  opinion: Opinion;
}

export interface Tag {
  id: string;
  name: string;
  associatedStar: number;
  createdAt: Date;
  updatedAt: Date;
}
