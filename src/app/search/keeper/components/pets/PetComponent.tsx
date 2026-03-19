import React from "react";
import { Pet } from "@/types/keeper.types";
import Avatar from "@/app/components/Avatar";
import { StarIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export default function PetComponent({ p }: { p: Pet }) {
  return (
    <Link
      target="_blank"
      href={`/mis-mascotas/perfil/${p.id}`}
      className="m-4 border-b border-background-stroke pb-2 flex items-center gap-2"
    >
      <div className="w-12 h-12">
        <Avatar rounded="md" image={p.image} />
      </div>
      <div>
        <h5 className="font-regular text-grey-500 ">{p.name}</h5>
        <p className="font-regular text-grey-400">{p.breed}</p>
        {/* <div className="flex gap-1">
          <p className="font-regular text-grey-400 text-sm">4.5</p>
          <StarIcon className="w-4 h-4 text-grey-400" />
        </div> */}
      </div>
    </Link>
  );
}
