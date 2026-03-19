import React from "react";
import CardTitle from "@/app/chats/components/chat-info/detail-card/CardTitle";
import { MapIcon, MapPinIcon } from "@heroicons/react/24/outline";
import CardSubtitle from "@/app/chats/components/chat-info/detail-card/CardSubtitle";
import Map from "@/app/components/Map";
import LoadingWrapper from "@/app/components/LoadingWrapper";
import { OrderDetail } from "@/types/orderDetail.type";

interface LocationCard {
  order: OrderDetail | null;
}

export default function LocationCard({ order }: LocationCard) {
  return (
    <LoadingWrapper loading={!order}>
      <div className="flex flex-col gap-4 md:h-full">
        <CardSubtitle
          subtitle={"Direccion del cuidador:"}
          icon={<MapPinIcon />}
          content={<div>{order?.profile.address}</div>}
        />
        <div className="h-80">
          <Map
            classes="h-full"
            defaultZoom={10}
            useUserLocation={false}
            location={{
              lat: parseFloat(order?.profile?.lat as unknown as string),
              lng: parseFloat(order?.profile?.lng as unknown as string),
            }}
          />
        </div>
      </div>
    </LoadingWrapper>
  );
}
