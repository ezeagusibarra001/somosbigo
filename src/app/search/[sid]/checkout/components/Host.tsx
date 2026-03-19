import Avatar from "@/app/components/Avatar";
import React from "react";

interface Host {
  image?: string;
  name: string;
}

export default function Host({ image, name }: Host) {
  return (
    <div className="border-t border-gray-200 pt-4">
      <h3 className="font-regular text-black pb-2">Anfitrión:</h3>
      <div className="flex items-center gap-2">
        <div className="w-10 h-10">
          <Avatar image={image} />
        </div>
        <p className="text-grey-500 font-regular">{name}</p>
      </div>
    </div>
  );
}
