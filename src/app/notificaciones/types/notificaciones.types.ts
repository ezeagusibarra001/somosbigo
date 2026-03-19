export enum NotificationType {
  All = "all",
  Unread = "unread",
  Services = "service",
  Messages = "message",
  Info = "informative",
}

export interface Notification {
  id: string;
  title: string;
  subtitle: string;
  type: Omit<Omit<NotificationType, "All">, "Unread">;
  date: string;
  isRead: boolean;
  variant: NotificationVariant;
  button?: {
    href: string;
    text: string;
  };
}

export interface NotificationItemProps extends Notification {
  hasDivider: boolean;
}

export enum NotificationVariant {
  Expired = "expired",
  Rejected = "rejected",
  Info = "info",
  Chat = "chat",
  New = "new",
  Rating = "rating",
}
