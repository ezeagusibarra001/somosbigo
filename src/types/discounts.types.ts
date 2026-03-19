import { Order } from "./api.types";

export interface Coupon {
  id: string;
  code: string;
  name: string;
  discount: number;
  isOneShot: boolean;
  createdAt: Date;
  orders: Order[];
}
