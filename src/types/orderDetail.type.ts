import { ServicesNames } from "./global.types";
import { ISelectedDay, OrderStatus } from "./orders.types";

export interface Pet {
  id: string;
  image: string;
  name: string;
}

interface Profile {
  firstName: string;
  lastName: string;
  image: string;
  countOfServicesProvided: number;
  averageStars: number;
  keeperId: string;
  userId: string;
  aboutMe: string;
  mpLinkedAt?: string | null;
  hasMercadoPagoLinked: boolean;
  lat: string;
  lng: string;
  address: string;
}

interface Hour {
  id: string;
  time: string;
  selectedDayId: string;
  isCheckin: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

interface Day {
  date: string;
  hours: Hour[];
}

interface ServiceInfo {
  status: OrderStatus;
  petServiceId: string;
  days: ISelectedDay[];
}

interface Price {
  activity: string;
  daysMultiplier: number;
  servicePriceOfKeeper: number;
  subtotal: number;
  discount: {
    amountDiscounted: number;
    code: string;
  };
  total: number;
  realPrice: number;
  paidPrice: number;
}

interface Location {
  lat: string;
  lng: string;
  address: string;
}

export interface OrderDetail {
  order: {
    keeperHasMercadoPagoLinked: boolean;
  };
  pets: Pet[];
  profile: Profile;
  serviceInfo: ServiceInfo;
  price: Price;
  location: Location;
}
