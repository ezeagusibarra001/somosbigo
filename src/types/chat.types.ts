import { Review } from "./keeper.types";
import { OrderStatus } from "./orders.types";
import { PublicOrder } from "./publicOrders.types";

export interface Message {
  content: string;
  status: string;
  senderId: string;
  id: string;
  createdAt: Date;
  attachment?: File[];
}

export interface File {
  url: string;
  fileType: "image" | "video";
  fileSize: number;
}

export interface Chat {
  id: string;
  orderId: string;
  keeperId: string;
  clientId: string;
  isDisabled: boolean;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
  clientPrice: number;
  keeperPrice: number;
  keeper: KeeperChat;
  client: ClientChat;
  order: OrderChat;
}

export interface OrderChat {
  id: string;
  status: OrderStatus;
  userId: string;
  petServiceId: string;
  discountId: string | null;
  isFree: boolean;
  paidPrice: string;
  realPrice: string;
  keeperId: string;
  serviceExecutions: number;
  nroOrden: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  opinion?: Review;
  publication?: PublicOrder;
}

export interface KeeperChat {
  id: string;
  userId: string;
  tag: string;
  isVisible: boolean;
  frontDniImage: string;
  backDniImage: string;
  cbu: string;
  bankAccountType: number;
  bankCode: string;
  image: string;
  takesMultipleClients: boolean;
  isFoodFree: boolean;
  hasKids: boolean;
  hasPet: boolean;
  aboutMe: string;
  aboutService: string;
  cardholder: string;
  alias: string;
  hasConversion: boolean;
  isArchived: boolean;
  percentageOfCompletion: number;
  withdrawableBalance: number;
  accumulatedBalance: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  user: ClientChat;
}

export interface ClientChat {
  id: string;
  email: string;
  sex: string;
  phone: string;
  birthday: string;
  displayName: string;
  firstName: string;
  lastName: string;
  photoUrl: string | null;
  wannaBeKeeper: boolean;
  verifiedPhone: boolean;
  status: string;
  lastSeenAt: string;
  dni: string;
  country: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export type ChatView = "list" | "chat" | "info";
export type ChatFilter = "all" | "unread" | "clients" | "keepers";
