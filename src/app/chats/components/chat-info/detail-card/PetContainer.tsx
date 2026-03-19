import { Pet } from "@/types/orderDetail.type";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import React from "react";

interface PetContainer {
  pet: Pet;
}

export default function PetContainer({ pet }: PetContainer) {
  return (
    <div className="flex justify-between items-center pt-2">
      <div className="flex gap-2">
        <img
          src={pet.image}
          className="object-center w-6 h-6 aspect-square rounded-sm"
        />
        <p className="text-grey-500">{pet.name}</p>
        {/* <div className="flex justify-center items-center text-grey-200 gap-1">
          <p className="font-light text-sm"></p>
          <StarIcon className="h-4 w-4" />
        </div> */}
      </div>
      <Link
        href={`/mis-mascotas/perfil/${pet.id}`}
        className="text-black flex gap-2 items-center"
      >
        <p className="text-sm">Ver más</p>
        <ChevronRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
