import React from "react";
import Avatar from "@/app/components/Avatar";
import Price from "@/app/search/components/Price";

interface HostHeaderProps {
  mobile?: boolean;
  price?: number;
  image?: string;
  name?: string | null;
}

export default function HostHeader({
  mobile = false,
  image,
  price,
  name,
}: HostHeaderProps) {
  if (mobile) {
    return (
      <div className="flex md:hidden justify-between items-center">
        <div className="w-28 h-28">
          <Avatar image={image} />
        </div>
        <div className="flex gap-2 flex-col items-end text-right">
          <div>
            <p className="text-2xl font-semibold text-primary-800">{name}</p>
            <Price price={price} />
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <>
        <div className="md:flex hidden justify-between items-center">
          <div className="w-28 h-28">
            <Avatar image={image} />
          </div>
        </div>
        <div className="md:flex hidden gap-2 flex-col items-end text-right">
          <div>
            <p className="text-2xl font-semibold text-primary-800">{name}</p>
            <Price price={price} />
          </div>
        </div>
      </>
    );
  }
}
