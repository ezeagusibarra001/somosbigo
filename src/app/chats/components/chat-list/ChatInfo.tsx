import ServiceStatus from "@/app/chats/components/chat-info/ServiceStatus";
import { AuthContext } from "@/context/AuthContext";
import { Chat, Message } from "@/types/chat.types";
import { classNames } from "@/utils/app/className";
import { isoToDdmmyyyy } from "@/utils/app/dates";
import React, { useContext } from "react";

interface ChatInfoProps {
  chat: Chat;
}

// Función para obtener el remitente del mensaje
const getSenderName = (
  message: Message,
  isClient: boolean,
  chat: Chat,
  userId?: string
) => {
  const iAmTheSender = message.senderId === userId;
  if (iAmTheSender) return "Tú: ";
  const senderName = isClient
    ? chat.keeper.user?.firstName || "Cuidador"
    : chat.client?.firstName || "Cliente";
  return `${senderName}: `;
};

// Función para formatear el contenido del último mensaje
const formatLatestMessage = (message: Message, senderName: string) => {
  const contentPreview = message.content.slice(0, 30) || "Imagen";
  const ellipsis = message.content.length > 30 ? "..." : "";
  return `${senderName} ${contentPreview}${ellipsis}`;
};

// Componente principal
export default function ChatInfo({ chat }: ChatInfoProps) {
  const { userData } = useContext(AuthContext);
  const isClient = userData?.id === chat.clientId;

  const latestMessage =
    chat.messages.length > 0
      ? formatLatestMessage(
          chat.messages[0],
          getSenderName(chat.messages[0], isClient, chat, userData?.id)
        )
      : "";

  const hasUnreadMessages = chat.messages.some(
    (msg) => msg.status === "sent" && msg.senderId !== userData?.id
  );

  const {
    firstName: clientFirstName,
    lastName: clientLastName,
    email: clientEmail,
  } = chat.client;
  const {
    firstName: keeperFirstName,
    lastName: keeperLastName,
    email: keeperEmail,
  } = chat.keeper.user;

  const getDisplayName = (
    firstName?: string,
    lastName?: string,
    email?: string
  ) => {
    if (firstName || lastName) {
      return `${firstName || ""} ${lastName || ""}`.trim();
    }
    return email || "Usuario";
  };

  return (
    <div className="flex-1 min-w-0">
      <div className="flex justify-between items-baseline">
        <h3 className="text-base text-gray-900 truncate">
          {isClient
            ? getDisplayName(keeperFirstName, keeperLastName, keeperEmail)
            : getDisplayName(clientFirstName, clientLastName, clientEmail)}
        </h3>
        <span className="text-xs text-gray-500">
          {isoToDdmmyyyy(chat.createdAt)}
        </span>
      </div>
      <p
        className={classNames(
          "text-xs  truncate text-left",
          hasUnreadMessages ? "font-bold text-grey-500" : "text-gray-500"
        )}
      >
        {latestMessage}
      </p>
      <div className="flex flex-col gap-1 lg:flex-row lg:items-center mt-1">
        <ServiceStatus status={chat.order.status} />
        <p className="text-xs font-bold truncate text-left lg:mt-0.5">
          #{chat.order.nroOrden}
        </p>
      </div>
    </div>
  );
}
