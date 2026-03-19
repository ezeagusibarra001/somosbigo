import { FormOrder, PetService } from "./api.types";
import { Keeper } from "./keeper.types";
import { Order } from "./orders.types";
import { Pet } from "./pets.types";

export interface PublicOrder {
  id: string;
  orderId: string;
  budget: number;
  message: string;
  keepers: UserOrder[];
  createdAt: string;
  updatedAt: string;
  applied: boolean;
  distance: number;
  order: Order;
  totalPrice: number;
}

export interface KeepersOfPublication {
  keeperId: string;
  orderId: string;
  isAccepted: boolean;
  isPostulated: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  deletedAt: string | null; // Can be null
}

export interface UserOrder {
  userId: string;
  id: string;
  KeepersOfPublication: KeepersOfPublication;
}

export interface PublicOrderDetail {
  id: string;
  orderId: string;
  budget: number;
  totalPrice: number;
  message: string;
  order: Order;
  distance: number | null;
  keepers: UserOrder[];
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}
