import React, { useEffect, useState } from "react";
import { ChatBubbleBottomCenterTextIcon } from "@heroicons/react/20/solid";
import { XMarkIcon } from "@heroicons/react/24/solid";
import ChatBubble from "./ChatBubble";
import { Chat, OrderChat } from "@/types/chat.types";
import { OrderStatus } from "@/types/orders.types";
import { useRouter } from "next/navigation";
import Button from "@/app/components/Button";
import Pay from "@/app/chats/components/chat-assistant/Pay";
import Qualify from "@/app/chats/components/chat-assistant/Qualify";
import Acept from "@/app/chats/components/chat-assistant/Acept";
import Reject from "@/app/chats/components/chat-assistant/Reject";
import { motion } from "framer-motion";
import { clientMessages, keeperMessages } from "./data/messages";
import { useChats } from "../../context/ChatsContext";
import { classNames } from "@/utils/app/className";
import { getChatMessages } from "./util/getChatMessages";

export default function FloatingAssistant({
  chat,
  isClient,
  position,
  yMovement = "0",
}: {
  chat: Chat;
  isClient: boolean;
  position: "right" | "left";
  yMovement?: "0" | "2" | "4" | "6";
}) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [hasNotification, setHasNotification] = useState(false);
  const { updateOrder } = useChats();

  const MOVEMENT_MAP = {
    "0": "bottom-[6rem]",
    "2": "bottom-[8rem]",
    "4": "bottom-[10rem]",
    "6": "bottom-[12rem]",
  };

  const isKeeperInPublication = (order: OrderChat) => {
    const res = order.publication?.keepers.some(
      (keeper) => keeper.id === chat.keeperId
    );
    return !!res;
  };

  const buttonByChat = () => {
    const order = chat.order;
    const userButtons: Record<OrderStatus, JSX.Element | null> = {
      [OrderStatus.INTERVIEW]: !isKeeperInPublication(order) ? null : (
        <Pay
          orderId={order.id}
          text="Pagar y confirmar"
          acceptOrder
          keeperId={chat.keeperId}
        />
      ),
      [OrderStatus.PENDING]: <Pay orderId={order.id} />,
      [OrderStatus.DECLINED]: (
        <Button
          text="Buscar nuevo cuidador"
          color="dark-red"
          onClick={() => {
            router.push("/");
          }}
        />
      ),
      [OrderStatus.EXPIRED]: null,
      [OrderStatus.CANCELLED]: (
        <Button
          text="Buscar nuevo cuidador"
          color="dark-red"
          onClick={() => {
            router.push("/");
          }}
        />
      ),
      [OrderStatus.INACTIVE]: (
        <Button
          text="Reenviar solicitud"
          color="dark-red"
          onClick={() => updateOrder(order.id, OrderStatus.INTERVIEW)}
        />
      ),
      [OrderStatus.APPROVED]: null,
      [OrderStatus.IN_PROCESS]: null,
      [OrderStatus.REFUNDED]: null,
      [OrderStatus.UN_PAID]: null,
      [OrderStatus.TOBEREFUNDED]: null,
      [OrderStatus.END]: order.opinion ? (
        <Button
          text="Volver a contratar"
          color="violet"
          onClick={() =>
            router.push(
              `/search/keeper/${chat.keeperId}?petServiceId=${order.petServiceId}`
            )
          }
        />
      ) : (
        <Qualify orderId={order.id} keeperImg={chat.keeper.image} />
      ),
      [OrderStatus.REJECTED]: <Pay orderId={order.id} />,
    };

    const nonUserButtons: Record<OrderStatus, JSX.Element | null> = {
      [OrderStatus.INTERVIEW]: isKeeperInPublication(order) ? null : (
        <div className="flex gap-2">
          <Acept orderId={order.id} />
          <Reject orderId={order.id} />
        </div>
      ),
      [OrderStatus.PENDING]: null,
      [OrderStatus.REJECTED]: null,
      [OrderStatus.EXPIRED]: null,
      [OrderStatus.CANCELLED]: null,
      [OrderStatus.INACTIVE]: null,
      [OrderStatus.APPROVED]: null,
      [OrderStatus.IN_PROCESS]: null,
      [OrderStatus.REFUNDED]: null,
      [OrderStatus.UN_PAID]: null,
      [OrderStatus.TOBEREFUNDED]: null,
      [OrderStatus.END]: null,
      [OrderStatus.DECLINED]: null,
    };

    const status = isClient ? userButtons : nonUserButtons;
    return status[order.status];
  };

  const questionByChat = () => {
    const { informative, actionable } = getChatMessages(chat, isClient);
    return buttonByChat()
      ? actionable
        ? [informative, actionable]
        : null
      : [informative];
  };

  useEffect(() => {
    const hasButton = buttonByChat() !== null;
    setHasNotification(!isOpen && !hasButton);
    if (hasButton) setIsOpen(true);
  }, [chat]);

  return (
    <div
      className={classNames(
        "absolute z-50",
        position === "left" ? "left-4" : "right-4",
        MOVEMENT_MAP[yMovement]
      )}
    >
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          className="bg-blue-500 text-white rounded-full p-3 shadow-lg hover:bg-blue-600 transition-colors"
          animate={hasNotification ? { y: [0, -10, 0] } : {}}
          transition={{ repeat: Infinity, repeatType: "loop", duration: 0.6 }}
        >
          {hasNotification && (
            <span className="bg-red flex justify-center items-center rounded-full text-white p-1.5 w-6 h-6 text-xs absolute -right-2 -top-2">
              1
            </span>
          )}
          <ChatBubbleBottomCenterTextIcon className="w-8 h-8" />
        </motion.button>
      )}
      {isOpen && (
        <motion.div
          className="bg-white rounded-lg shadow-xl w-80 max-h-[500px] flex flex-col"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <div className="flex justify-between items-center p-4 border-b">
            <h3 className="font-semibold">Asistente de SomosBigo</h3>
            <button
              onClick={() => {
                setIsOpen(false);
                setHasNotification(!!buttonByChat());
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-grow overflow-y-auto p-4 space-y-4">
            {questionByChat()?.map((question, index) => (
              <ChatBubble key={index} message={question} isUser={false} />
            ))}
          </div>
          <div className="p-4 border-t">{buttonByChat()}</div>
        </motion.div>
      )}
    </div>
  );
}
