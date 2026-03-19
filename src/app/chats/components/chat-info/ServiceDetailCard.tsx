import React from "react";
import CardSubtitle from "@/app/chats/components/chat-info/detail-card/CardSubtitle";
import { BookmarkSquareIcon } from "@heroicons/react/24/outline";
import ServiceStatus from "@/app/chats/components/chat-info/ServiceStatus";
import { getService } from "@/utils/app/components/ordenes";
import ServiceDate from "@/app/chats/components/chat-info/detail-card/ServiceDate";
import { OrderDetail } from "@/types/orderDetail.type";
import { SERVICES, SERVICES_ID } from "@/constants/Services";
import Skeleton from "@/app/components/Skeleton";

interface ServiceDetailCard {
  order: OrderDetail | null;
}

export default function ServiceDetailCard({ order }: ServiceDetailCard) {
  if (!order) {
    return <Skeleton count={3} />;
  }
  return (
    <div className="flex flex-col gap-4 w-full pt-6 md:pt-0">
      <CardSubtitle
        icon={<BookmarkSquareIcon />}
        subtitle={"Estado del servicio:"}
        content={<ServiceStatus status={order?.serviceInfo.status} />}
      />
      <CardSubtitle
        icon={<BookmarkSquareIcon />}
        subtitle={"Mi servicio es:"}
        content={getService(
          SERVICES_ID[
            order?.serviceInfo.petServiceId as keyof typeof SERVICES_ID
          ] as keyof typeof SERVICES
        )}
      />
      <ServiceDate
        serviceName={
          SERVICES_ID[
            order?.serviceInfo.petServiceId as keyof typeof SERVICES_ID
          ] as keyof typeof SERVICES
        }
        serviceDate={order?.serviceInfo.days}
      />
    </div>
  );
}
