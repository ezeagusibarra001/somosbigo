import { Chat } from "@/types/chat.types";
import { OrderStatus } from "@/types/orders.types";
import { clientMessages, keeperMessages } from "../data/messages";

type MessageContent = {
  informative: string;
  actionable?: string;
};

type MessageResolver = (chat: Chat) => MessageContent;

const clientDynamicResolvers: Partial<Record<OrderStatus, MessageResolver>> = {
  [OrderStatus.END]: (chat) => {
    if (chat.order.opinion) {
      return {
        informative: "Tu servicio ha finalizado.",
        actionable: "¿Querés volver a contratar?",
      };
    } else {
      return {
        informative:
          "Tu servicio ha finalizado. Comparte tu experiencia calificando al cuidador.",
        actionable: "¿Qué tal te pareció el servicio?",
      };
    }
  },

  // Podés agregar más resolvers especiales acá si surge la necesidad:
  // [OrderStatus.INACTIVE]: (chat) => ({ ... }),
};

export function getChatMessages(chat: Chat, isClient: boolean): MessageContent {
  const { order } = chat;

  if (isClient) {
    const resolver = clientDynamicResolvers[order.status];
    if (resolver) return resolver(chat);

    // fallback a mensajes estáticos
    return clientMessages[order.status];
  }

  return keeperMessages[order.status];
}
