import { StarIcon } from "@heroicons/react/24/outline";
import React from "react";
import { OrderDetail } from "@/types/orderDetail.type";
import Skeleton from "@/app/components/Skeleton";
import Link from "next/link";

interface ProfileCard {
  order: OrderDetail | null;
}
export default function ProfileCard({ order }: ProfileCard) {
  if (!order) {
    return <Skeleton count={2} />;
  }
  return (
    <>
      <div className=" flex flex-col justify-center items-center gap-2">
        <Link
          className="self-end text-xs underline text-gray-400 hidden md:flex"
          href={`/search/keeper/${order.profile.keeperId}?petServiceId=${order.serviceInfo.petServiceId}`}
        >
          Ver perfil
        </Link>
        <img
          src={order.profile.image}
          className="object-center max-h-14 aspect-square rounded-full"
        />
        <p className="font-regular text-lg">
          {order.profile?.firstName} {order.profile?.lastName}
        </p>
      </div>
      <p className="font-light text-center text-grey-300">
        {order.profile.aboutMe}
      </p>
      <div className="flex justify-evenly mx-4 mt-4">
        <div className="flex flex-col justify-center items-center">
          <p className="font-bold text-xl">
            {order.profile.countOfServicesProvided}
          </p>
          <p className="text-center font-light text-sm">Servicios prestados</p>
        </div>
        <div className="flex flex-col justify-center items-center">
          <div className="flex justify-center">
            <p className="font-bold text-xl ">
              {order.profile.averageStars.toFixed(1)}
            </p>
            <StarIcon className="h-5 w-5" />
          </div>
          <p className="font-light text-sm">Calificación</p>
        </div>
      </div>
    </>
  );
}
