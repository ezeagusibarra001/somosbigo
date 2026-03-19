import Icon from "@/app/components/Icon";
import Link from "next/link";
import React from "react";

export const PetNotFound = () => {
  return (
    <div className="h-[calc(100vh-10rem)] text-primary-800 flex flex-col gap-6 justify-center items-center">
      <h2 className="text-grey pt-10">ERROR #404</h2>
      <p className="text-2xl">Mmm... Algo huele mal.</p>
      <div className="w-16">
        <Icon name="caca" />
      </div>
      <p>No existe la mascota que estás buscando. </p>
      <Link
        href="/mis-mascotas"
        className="p-3 rounded-full bg-primary-500 text-white"
      >
        {" "}
        Mis mascotas
      </Link>
    </div>
  );
};
