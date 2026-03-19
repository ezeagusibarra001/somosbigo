"use client";

import { Chat } from "@/types/chat.types";
import {
  ArrowLeftIcon,
  BookmarkSquareIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  CurrencyDollarIcon,
  MapIcon,
} from "@heroicons/react/24/outline";
import { useGetCurrentOrderData } from "../hooks/useGetCurrentOrderData";
import ProfileCard from "@/app/chats/components/chat-info/ProfileCard";
import CardAccordion from "@/app/components/CardAccordion";
import ServiceDetailCard from "@/app/chats/components/chat-info/ServiceDetailCard";
import PetCard from "@/app/chats/components/chat-info/PetCard";
import LocationCard from "@/app/chats/components/chat-info/LocationCard";
import PriceCard from "@/app/chats/components/chat-info/PriceCard";
import ReviewCard from "@/app/chats/components/chat-info/ReviewCard";
import Icon from "@/app/components/Icon";

interface ChatInfoProps {
  chat: Chat;
  onBack: () => void;
}

export function ChatInfo({ chat, onBack }: ChatInfoProps) {
  const { order, isError } = useGetCurrentOrderData(
    chat.orderId,
    chat.keeperId
  );

  return (
    <div className="flex flex-col max-h-full overflow-y-auto gap-4">
      <div className="flex justify-between items-center px-4 pt-8 pb-4">
        <button onClick={onBack}>
          <ArrowLeftIcon className="w-6 h-6" />
        </button>
        <h2 className="text-xl ">
          Reserva <span className="font-bold">#{chat.order.nroOrden}</span>
        </h2>
      </div>
      {isError ? (
        <div className="flex flex-col items-center justify-center h-full">
          <p className="text-red-500">Hubo un error al cargar la orden.</p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-lg border p-4">
            <ProfileCard order={order} />
          </div>
          <CardAccordion
            text={"Datos del servicio"}
            icon={<BookmarkSquareIcon />}
          >
            <ServiceDetailCard order={order} />
          </CardAccordion>
          <CardAccordion text={"Mascotas"} icon={<Icon name={"paw"} />}>
            <PetCard pets={order?.pets} />
          </CardAccordion>
          <CardAccordion text={"Ubicacion"} icon={<MapIcon />}>
            <LocationCard order={order} />
          </CardAccordion>
          <CardAccordion text={"Precio"} icon={<CurrencyDollarIcon />}>
            <PriceCard order={order} />
          </CardAccordion>
          <CardAccordion
            text={"Comentarios"}
            icon={<ChatBubbleOvalLeftEllipsisIcon />}
          >
            <ReviewCard kid={chat.keeperId} />
          </CardAccordion>
        </>
      )}
    </div>
  );
}
